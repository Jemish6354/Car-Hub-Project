import { LightningElement, wire } from 'lwc';
import {getObjectInfo, getPicklistValues} from 'lightning/uiObjectInfoApi';
import CAR_OBJECT from '@salesforce/schema/Car__c';

//car schema
import CATEGORY_FIELD from '@salesforce/schema/Car__c.Category__c';
import MAKE_FIELD from '@salesforce/schema/Car__c.Make__c';
// constants
const CATEGORY_ERROR = 'Error loading categories';
const MAKE_ERROR = 'Error loading Make Types';

// importing channel
import CAR_FILTERED_MESSAGE from '@salesforce/messageChannel/Postman__c'
import {publish, MessageContext} from 'lightning/messageService'
export default class CarFilter extends LightningElement {
    filters={
        searchKey: '',
        maxPrice:999999
    }
    timer
    categoryError = CATEGORY_ERROR
    makeError = MAKE_ERROR

    @wire(MessageContext) context

    // fetching category & make picklist
    @wire(getObjectInfo, {objectApiName:CAR_OBJECT })
    carObjectInfo

    @wire(getPicklistValues, {
        recordTypeId:'$carObjectInfo.data.defaultRecordTypeId',
        fieldApiName: CATEGORY_FIELD
    })categories

    @wire(getPicklistValues, {
        recordTypeId:'$carObjectInfo.data.defaultRecordTypeId',
        fieldApiName: MAKE_FIELD
    })makeType

    // search key handler
    handleSearchKeyChange(event){
        console.log(event.target.value)
        // create new object and update below
        this.filters= {...this.filters, "searchKey": event.target.value} 
        this.sendDataToCarList()
    }

    // price range handler
    handleMaxpriceChange(event){
        console.log(event.target.value)
        const value = parseFloat(event.target.value)
        // create new object and update below
        this.filters= {...this.filters, "maxPrice": event.target.value} 
        this.sendDataToCarList()
    }

    handlecheckbox(event){

        if(!this.filters.categories){
            const categories = this.categories.data.values.map(item=>item.value)
            const makeType = this.makeType.data.values.map(item=>item.value)
            this.filters = {...this.filters, categories, makeType}
        } 
        
        
        const {name, value} = event.target.dataset
        if(event.target.checked){
            if(!this.filters[name].includes(value)){
                this.filters[name] = [...this.filters[name] , value]
            }

        } else {
            this.filters[name] = this.filters[name].filter(item=>item !== value)
        }

        this.sendDataToCarList()
        
        //console.log("name", name)
        //console.log("value", value)                                                                                                                                                                                                                                                                                                

    }

    sendDataToCarList(){

        // debouncing technique
        window.clearTimeout(this.timer);

        this.timer = window.setTimeout(()=>{
            publish(this.context, CAR_FILTERED_MESSAGE, {
                filters: this.filters
            })

        }, 400)


    }

    
}