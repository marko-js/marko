// child.marko
const $template = "<button> </button>";
const $walks = " D l";
const $second = /*@__PURE__*/ _let("second/5", ($scope) => _text($scope["#text/1"], $scope.second));
const $input_name = $second;
const $setup__script = _script("__tests__/child.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$second($scope, $scope.second + "!");
}));
const $setup = $setup__script;
const $input = ($scope, input) => $input_name($scope, input.name);
var child_default = /*@__PURE__*/ _template("__tests__/child.marko", $template, $walks, $setup, $input);

// template.marko
const $template = "<button> </button><!><!>";
const $walks = " D l%/&c";
let $load_Child_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:child.marko.setup.mjs"));
let $load_Child_tag_input_name = /*@__PURE__*/ _load_signal(($_) => import("./v:child.marko.input_name.mjs"));
const $first = /*@__PURE__*/ _let("first/7", ($scope) => _text($scope["#text/1"], $scope.first));
const $input_name = ($scope, input_name) => {
	$load_Child_tag_input_name($scope["#childScope/3"], input_name);
	$first($scope, input_name);
};
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$first($scope, $scope.first + "?");
}));
function $setup($scope) {
	$load_Child_setup($scope, $scope["#childScope/3"], $scope["#text/2"]);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_name($scope, input.name);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// v:child.marko.setup.js
const _ = [
	$template,
	$walks,
	$setup
];
