// child.marko
const $template = "<button> </button>";
const $walks = " D l";
const $count = /*@__PURE__*/ _let("count/6", ($scope) => _text($scope["#text/1"], $scope.count));
const $input_obj_count = $count;
const $setup__script = _script("__tests__/child.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
const $setup = $setup__script;
const $input = ($scope, input) => $input_obj($scope, input.obj);
const $input_obj = ($scope, input_obj) => $input_obj_count($scope, input_obj?.count);
var child_default = /*@__PURE__*/ _template("__tests__/child.marko", $template, $walks, $setup, $input);

// parent.marko
const $template = "<!><!><!>";
const $walks = "b%/&c";
initEmbedded("early");
let $load_Child_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:child.marko.setup.mjs"));
let $load_Child_tag_input_obj = /*@__PURE__*/ _load_signal(($_) => import("./v:child.marko.input_obj.mjs"));
const $obj = /*@__PURE__*/ _let("obj/2", ($scope) => $load_Child_tag_input_obj($scope["#childScope/1"], $scope.obj));
function $setup($scope) {
	$load_Child_setup($scope, $scope["#childScope/1"], $scope["#text/0"]);
	$obj($scope, { count: 0 });
}
var parent_default = /*@__PURE__*/ _template("__tests__/parent.marko", $template, $walks, $setup);

// template.marko
const $template = "<!><!><!>";
const $walks = "b%/&c";
let $load_Parent_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:parent.marko.setup.mjs"));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => console.log("page"));
function $setup($scope) {
	$load_Parent_setup($scope, $scope["#childScope/1"], $scope["#text/0"]);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

// v:child.marko.setup.js
const _ = [
	$template,
	$walks,
	$setup
];

// v:parent.marko.setup.js
const _ = [
	$template,
	$walks,
	$setup
];
