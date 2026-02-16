import { LightningElement, wire } from 'lwc';

// this use to extract field values
import {getFieldValue} from 'lightning/uiRecordApi';

// navigation setup
import {NavigationMixin} from 'lightning/navigation';

// car schema
import CAR_OBJECT from '@salesforce/schema/Car__c';

import NAME_FIELD from '@salesforce/schema/Car__c.Name';
import PICTURE_URL_FIELD from '@salesforce/schema/Car__c.Picture_URL__c';

import CATEGORY_FIELD from '@salesforce/schema/Car__c.Category__c';
import MAKE_FIELD from '@salesforce/schema/Car__c.Make__c';
import MSRP_FIELD from '@salesforce/schema/Car__c.MSRP__c';
import FUEL_FIELD from '@salesforce/schema/Car__c.Fuel_Type__c';
import SEATS_FIELD from '@salesforce/schema/Car__c.Number_of_Seats__c';
import CONTROL_FIELD from '@salesforce/schema/Car__c.Control__c';

import CAR_SELECTED_MESSAGE from '@salesforce/messageChannel/CarSelected__c'
import {subscribe, MessageContext, unsubscribe} from 'lightning/messageService'

export default class CarCard extends NavigationMixin(LightningElement) {

    objectName = CAR_OBJECT
    categoryField = CATEGORY_FIELD
    makeField = MAKE_FIELD
    msrpField = MSRP_FIELD
    fuelField = FUEL_FIELD
    seatsField = SEATS_FIELD
    controlField = CONTROL_FIELD

    pictureField
    nameField





    // id of Car__c individual record to display data
    // recordId = 'a00Qy000023aRrlIAE';
    recordId

    // car subscription data
    carSelectedSubscription

    @wire(MessageContext)
    context

    carNameField
    pictureField

    loadNameAndPicture(event){
        console.log("fetching event object and print")
        // console.log(event)
        const records = event.detail.records
        const record = records[this.recordId] // stored a record obj
        // this.pictureField = record.fields.Picture_URL__c.value;
        this.carNameField = getFieldValue(record, NAME_FIELD)
        this.pictureField = getFieldValue(record, PICTURE_URL_FIELD)
        console.log(this.pictureField)
        // this.pictureField = event.detail.records.fields.Picture_URL__c.value;

    }

    connectedCallback(){
        this.subscribeHandler()
    }

    subscribeHandler(){
        this.carSelectedSubscription = subscribe(this.context, CAR_SELECTED_MESSAGE, (message)=>{
            this.handleCarSelected(message)
        })
    }

    handleCarSelected(message){
        this.recordId = message.carId
    }

    disconnectedCallback(){
        unsubscribe(this.carSelectedSubscription)
        this.carSelectedSubscription = null
    }
    
    handleNavigateToRecord(){
        this[NavigationMixin.Navigate]({
            type:'standard__recordPage',
            attributes:{
                recordId: this.recordId,
                objectApiName: CAR_OBJECT.objectApiName,
                actionName: 'view'
            }
        })
    }

}