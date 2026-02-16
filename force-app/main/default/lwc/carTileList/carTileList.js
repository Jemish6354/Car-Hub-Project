import { LightningElement, wire } from 'lwc';
import getCars from '@salesforce/apex/CarController.getCars'

// importing message channel
import CAR_FILTERED_MESSAGE from '@salesforce/messageChannel/Postman__c'
import CAR_SELECTED_MESSAGE from '@salesforce/messageChannel/CarSelected__c'
import {publish, subscribe, MessageContext, unsubscribe} from 'lightning/messageService'

export default class CarTileList extends LightningElement {
    cars=[]
    error

    filters = {}
    carSubscriptionList
    
    @wire(MessageContext) context

    @wire(getCars, {filters: '$filters'})
    carHandler({data, error}){
        if(data){
            // console.log(data)
            this.cars = data
        } 

        if(error){
            console.log("getting and printing error here")
            console.log(error)
            this.error = error
        }
    }

    connectedCallback(){
        this.subscribeHandler()
    }

    subscribeHandler(){
        this.carSubscriptionList = subscribe(this.context, CAR_FILTERED_MESSAGE, (message)=>{
            this.handleMessageCustomMethod(message)
        })

    }

    handleMessageCustomMethod(message){
        this.filters = {...message.filters} // for best practises
        console.log(this.filters)
    }

    handlecarselected(event){
        console.log('selected car is ',event.detail)
        publish(this.context, CAR_SELECTED_MESSAGE, {
            carId:event.detail
        })
    }

    disconnectedCallback(){
        unsubscribe(this.carSubscriptionList)
        this.carSubscriptionList = null
    }

}