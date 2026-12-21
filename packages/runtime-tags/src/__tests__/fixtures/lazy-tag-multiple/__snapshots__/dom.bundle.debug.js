// child-a.marko
const $template = "<span class=a> </span>";
const $walks = "D l";
const $input_value = ($scope, input_value) => _text($scope["#text/0"], input_value);
const $setup__script = _script("__tests__/child-a.marko/effect#0", ($scope) => console.log("loaded a"));
const $setup = $setup__script;
const $input = ($scope, input) => $input_value($scope, input.value);
var child_a_default = /*@__PURE__*/ _template("__tests__/child-a.marko", $template, "D l", $setup, $input);

// child-b.marko
const $template = "<span class=b> </span>";
const $walks = "D l";
const $input_value = ($scope, input_value) => _text($scope["#text/0"], input_value * 2);
const $setup__script = _script("__tests__/child-b.marko/effect#0", ($scope) => console.log("loaded b"));
const $setup = $setup__script;
const $input = ($scope, input) => $input_value($scope, input.value);
var child_b_default = /*@__PURE__*/ _template("__tests__/child-b.marko", $template, "D l", $setup, $input);

// template.marko
const $template = "<button>Inc</button><!><!><!>";
const $walks = " b%/&b%/&c";
let $load_ChildA_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:child-a.marko.setup.mjs"));
let $load_ChildA_tag_input_value = /*@__PURE__*/ _load_signal(($_) => import("./v:child-a.marko.input_value.mjs"));
let $load_ChildB_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:child-b.marko.setup.mjs"));
let $load_ChildB_tag_input_value = /*@__PURE__*/ _load_signal(($_) => import("./v:child-b.marko.input_value.mjs"));
const $value = /*@__PURE__*/ _let("value/5", ($scope) => {
	$load_ChildA_tag_input_value($scope["#childScope/2"], $scope.value);
	$load_ChildB_tag_input_value($scope["#childScope/4"], $scope.value);
});
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$value($scope, +$scope.value + 1);
}));
function $setup($scope) {
	$load_ChildA_setup($scope, $scope["#childScope/2"], $scope["#text/1"]);
	$load_ChildB_setup($scope, $scope["#childScope/4"], $scope["#text/3"]);
	$value($scope, 0);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

// v:child-a.marko.setup.js
const _ = [
	$template,
	"D l",
	$setup
];

// v:child-b.marko.setup.js
const _ = [
	$template,
	"D l",
	$setup
];
