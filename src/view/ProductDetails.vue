<script>
    import pizza1 from '../assets/images/pizza1.jpg';
    import pizza2 from '../assets/images/pizza2.jpg';
    import pizza3 from '../assets/images/pizza3.jpg';
    import pizza4 from '../assets/images/pizza4.jpg';
    import pizza5 from '../assets/images/pizza5.jpg';
    import photo1 from '../assets/images/photo1.jpeg';
    import photo4 from '../assets/images/photo4.jpeg';
    import wrap3 from '../assets/images/wrap3.jpg';
    import wrap4 from '../assets/images/wrap4.jpg';
    import wrap1 from '../assets/images/wrap1.jpg';

    export default{  
        props: ["nameProduct"],
        data(){
        return {    
            product: 'Chawarma',
            // type: 'orientale',
            price : 12,
            promo: "",
            bestSellerProduct: false,
            isValidMSG: "",
            nbrProduct: 0,
            totalPrice: 0,
            image : wrap3,
            classicSale : true,
            superSale : false,
            notAvailable : false,
              ingredients : [
                "Olives",
                "Poulet roti",
                "Bacon",
                "Poivron",
                "Champignons",
                "Mozzarela",
                "Oeuf",
            ],
            sauces : [
                {
                    id: 1001,
                    type: "sauce tomate",
                    color: "#db4006",
                    image: wrap3,
                },
                {
                    id: 1002,
                    type: "Crème Fraiche",
                    color: "#e9cb8f",
                    image: wrap1,
                },
            ],
            energy: {
                kcal: 242,
                Glucides: 27.99,
                Fibres: 1.75,
                Protéines: 9.62,
                Set: 11,
            },
        }
    },

    
    methods: {

        addProduct(){    
            this.nbrProduct+=1

            if(this.superSale){
                this.totalPrice += this.price -5
            }else if(this.classicSale){
                this.totalPrice += this.price -2
            }else {
                this.totalPrice += this.price
            }   
        },

        removeProduct(){
            if(this.nbrProduct > 0){
                this.nbrProduct-=1 

            if(this.superSale){
                this.totalPrice-= this.price - 5
            }else if(this.classicSale){
                this.totalPrice-= this.price - 2
            }else{
                this.totalPrice -= this.price
            } 
            }  
        },

        updateImage(image){
            this.image = image;
        },
    },

    computed: {
        title(){
            return this.product + " " + this.nameProduct
        }
    }
} 
</script>


<template>
  <div class="back">
    <div class="product-image">
        <img :src="image" />
    </div>
            
    <div class="product-description">

        <h1>
            {{title}}
        </h1>
    <div class="product-description-image">
        <img v-show="this.bestseller" class="best-seller-product" :src="wrap4" />
    </div>

    <p v-show="notAvailable">Momentanément Indisponible</p>

        <p v-if="superSale" class="span-super-promotion">
            <span id="span-price">{{price}} € </span>
            <span >{{price - 5}} € SUPER PROMOTION </span>
        </p>
        <p v-else-if="classicSale" class="span-promotion-classique">
            <span>{{price}} € </span>
            <span>{{price - 2}} €  CLASSIQUE PROMOTION</span>
        </p>
        <p v-else>
            <span>{{price}} € </span>
        </p>


        <strong id="ingredient">Ingrédients</strong>
            <div class="span">
                <span v-for="(ingredient, index) in ingredients" :key="index">
                    {{ingredient + "   ,   "}} 
                </span>
            </div>
            <br />

            <div class="sauces">
                <strong >Sauces au choix</strong>
                    <ul>
                        <li :style="{backgroundColor : sauce.color}" @mouseover="updateImage(sauce.image)" v-for="sauce in sauces" :key="sauce.id">
                            {{sauce.type}}
                        </li>     
                    </ul>
            </div>

            <div class="valeur-nutritionelle">
                <strong >Valeurs nutritionnelles pour 100 grammes</strong>
                    <ul>
                        <li v-for="(value, name, index) in energy" :key="index">
                            {{name}} : {{value}}
                        </li>
                    </ul>
            </div>
            <br />
            <button :class="{notActiveBtn : notAvailable === true}" @click="addProduct()" :disabled="notAvailable === true">Ajouter une commande</button>

            <button @click="removeProduct()">Supprimer une commande</button>

    <table class="commande">
        <thead>
            <tr>
                <th colspan="2">Votre commande</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>{{title}} </td>
                <td>{{nbrProduct}} </td>
            </tr>

            <tr>
                <td>Code Promo</td>
                <td class="Promo">
                    <input v-model="promo" placeholder="Ajouter un code promo">   
                </td>        
            </tr>

            <tr>
                <td>Total a payer</td>
                <td>
                    <transition name="bounce">
                        <div v-if="promo === 'royale'">
                            (-3€)
                        <span class="sale"> 
                            {{totalPrice}} €
                        </span>
                            {{totalPrice - 3}} €
                        </div>
                        <div v-else>{{totalPrice}} €</div>
                    </transition>
                </td>
            </tr>
        </tbody>
    </table>
    </div> 
  </div>
            
</template>


<style scoped>
    @import url("https://fonts.googleapis.com/css2?family=Roboto&display=swap");


    h1{
        font-size: 50px;
        font-weight: 700;
        margin: 0;
        line-height: 1.1;
        font-family: "Roboto, sans-serif";
    }

    .product-image{ 
        width: 300px;
        height: 150px;
    }


    img{
        width: 350px;
        height: 250px;
        padding: 15px;
    }

    .product-description{ 
        position: relative;
        bottom: 80px;   
    }

    .product-description h1{
        text-align: center;
    }

    .span-super-promotion{
        text-align: center;
    }

   
    .span-promotion-classique{
        text-align: center;
    }

    .span{
        text-align: center;
    }


    span{
        text-decoration: underline;
        color: white;
        font-size: 20px;
    }


    #ingredient{
        position: relative;
        left: 600px;
        font-size: 22px;
    }


    .sauces{
        position: relative;
        left: 600px;
    }

    .sauces li{
        list-style: none;
        color: white;
        width: 90px;
        height: 25px;
        margin: 10px;
        border-radius: 10px;
        cursor: pointer;
        position: relative;
        right: 46px;
    }

    .valeur-nutritionelle{
        position: relative;
        left: 500px;
        font-size: 20px;
    }

    .valeur-nutritionelle li{
        color: white;
    }


    button{
        background-color: rgb(255, 0, 0, 0.8);
        color: white;
        text-align: center;
        width: 250px;
        height: 50px;
        cursor: pointer;
        position: relative;
        left: 515px;
    }


    .commande{
        position: fixed;
        border-collapse: collapse;
        top: 47px;  
        right: 10px; 
        width: 350px;
        max-width: 90%;
        text-align: center;
        font-family: Arial, Helvetica, sans-serif;  

    }

    .commande th{
        border: 1px solid #000;
        padding: 8px;
        font-weight: bold;
        background-color: #f2F2F2;
    }

    .commande td,
    .commande th{
        width: 50%;
        border: 1px solid #000;
    }

    .commande td{
        padding: 8px;
        background-color: rgb(128, 128, 128,0.5);
    }

    .commande tr:nth-child(1),
    .commande tr:nth-child(2){
        background-color: #fff;
    }

    input{
        border: 2px solid #000;
        outline: none;
        border: none;
    }

    .promoValid{
        position: fixed;
        bottom: 0;
        left: 1050px;
        bottom: 150px;
    }

    .notActiveBtn{
        background-color: #f6f6f6;
        border-color: #f6f6f6;
        color: gray;
        cursor: not-allowed;
        text-decoration: line-through;
    }

    .notActiveBtn:hover{
        background-color: #f6f6f6;
    }

    .sauces strong li{
        text-align: center;
    }


    .bounce-enter-active{
        animation: bounce-in 0.5s;
    }

    @keyframes bounce-in{
        0%{
            transform: scale(0);
        }

        50%{
            transform: scale(1.25);
        }

        100%{
            transform: scale(1);
        }
    }

    footer{
        text-align: center;
    }

    footer button{
        background-color: transparent;
        color: black;
        width: 500px;
        margin-top: 10px;
    }

    footer button:hover{
        background-color: red;
    }


    em{
        font-size: 20px;
        position: absolute;
        bottom: 200px;
        left: 1010px;

    }

    td input{
        width: 150px;
    }

    #show-modal{
        position: absolute;
        bottom: 120px;
        left: 1050px;
    }

    .modal-mask{
    background-color: gray; 
    width: 200px;
    text-align: center;
    position: absolute;
    bottom: 0;
    left: 600px;
    
    }

    .modal-header{
        color: red;
    }

    .modal-footer{
        color: red;
    }
</style>