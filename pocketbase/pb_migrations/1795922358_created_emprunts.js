/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = new Collection({
    "createRule": "emprunteur = @request.auth.id && @request.auth.id != \"\"",
    "deleteRule": null,
    "fields": [
      {
        "autogeneratePattern": "[a-z0-9]{15}",
        "help": "",
        "hidden": false,
        "id": "text3208210256",
        "max": 15,
        "min": 15,
        "name": "id",
        "pattern": "^[a-z0-9]+$",
        "presentable": false,
        "primaryKey": true,
        "required": true,
        "system": true,
        "type": "text"
      },
      {
        "cascadeDelete": false,
        "collectionId": "pbc_3488873247",
        "help": "",
        "hidden": false,
        "id": "relation3098855155",
        "maxSelect": 1,
        "minSelect": 0,
        "name": "equipement",
        "presentable": false,
        "required": true,
        "system": false,
        "type": "relation"
      },
      {
        "cascadeDelete": false,
        "collectionId": "_pb_users_auth_",
        "help": "",
        "hidden": false,
        "id": "relation2501928926",
        "maxSelect": 1,
        "minSelect": 0,
        "name": "emprunteur",
        "presentable": false,
        "required": true,
        "system": false,
        "type": "relation"
      },
      {
        "help": "",
        "hidden": false,
        "id": "date2738009837",
        "max": "",
        "min": "",
        "name": "retour_prevu",
        "presentable": false,
        "required": true,
        "system": false,
        "type": "date"
      }
    ],
    "id": "pbc_1136758804",
    "indexes": [],
    "listRule": "emprunteur = @request.auth.id && @request.auth.id != \"\"",
    "name": "emprunts",
    "system": false,
    "type": "base",
    "updateRule": null,
    "viewRule": "emprunteur = @request.auth.id && @request.auth.id != \"\""
  });

  return app.save(collection);
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_1136758804");

  return app.delete(collection);
})
