import { LightningElement, api} from 'lwc';

// import static resource
import PLACEHOLDER from '@salesforce/resourceUrl/placeholder';


export default class Placeholder extends LightningElement {
    @api message

    imageUrl = PLACEHOLDER
}