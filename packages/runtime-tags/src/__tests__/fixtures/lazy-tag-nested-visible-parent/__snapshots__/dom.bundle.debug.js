// template.marko
const $template = "<!><!><!>";
const $walks = "b%/&c";
const $load_Child_trigger = /*@__PURE__*/ _load_trigger("ready:__tests__/child.marko", /*@__PURE__*/ _load_visible_trigger("body"));
let $load_Child_setup = /*@__PURE__*/ _load_setup(/*@__PURE__*/ $load_Child_trigger(($_) => import("./v:child.marko.setup.mjs")));
function $setup($scope) {
	$load_Child_setup($scope, $scope["#childScope/1"], $scope["#text/0"]);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

// child.marko
const $template = "<button class=child>child:<!></button><!><!>";
const $walks = " Db%l%/&c";
let $load_GrandChild_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:grand-child.marko.setup.mjs"));
let $load_GrandChild_tag_input_obj = /*@__PURE__*/ _load_signal(($_) => import("./v:grand-child.marko.input_obj.mjs"));
const $obj = /*@__PURE__*/ _let("obj/4", ($scope) => {
	$load_GrandChild_tag_input_obj($scope["#childScope/3"], $scope.obj);
	$obj_name($scope, $scope.obj?.name);
});
const $obj_name = /*@__PURE__*/ _const("obj_name", ($scope) => _text($scope["#text/1"], $scope.obj_name));
const $setup__script = _script("__tests__/child.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$obj($scope, {
		...$scope.obj,
		name: $scope.obj.name + "!"
	});
}));
function $setup($scope) {
	$load_GrandChild_setup($scope, $scope["#childScope/3"], $scope["#text/2"]);
	$obj($scope, { name: "shared" });
	$setup__script($scope);
}
var child_default = /*@__PURE__*/ _template("__tests__/child.marko", $template, $walks, $setup);

// grand-child.marko
const $template = "<button class=grand>grand:<!></button>";
const $walks = " Db%l";
const $copy = /*@__PURE__*/ _let("copy/5", ($scope) => $copy_name($scope, $scope.copy?.name));
const $copy_name = /*@__PURE__*/ _const("copy_name", ($scope) => _text($scope["#text/1"], $scope.copy_name));
const $input_obj = $copy;
const $setup__script = _script("__tests__/grand-child.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$copy($scope, {
		...$scope.copy,
		name: $scope.copy.name + "?"
	});
}));
const $setup = $setup__script;
const $input = ($scope, input) => $input_obj($scope, input.obj);
var grand_child_default = /*@__PURE__*/ _template("__tests__/grand-child.marko", $template, $walks, $setup, $input);

// v:child.marko.setup.js
const _ = [
	$template,
	$walks,
	$setup
];

// v:grand-child.marko.setup.js
const _ = [
	$template,
	$walks,
	$setup
];
