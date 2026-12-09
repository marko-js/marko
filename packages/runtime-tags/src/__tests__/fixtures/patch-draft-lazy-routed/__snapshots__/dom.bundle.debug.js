// child.marko
const $template = "<a href=/next>next</a><p> </p>";
const $walks = " bD l";
const $status = /*@__PURE__*/ _fill_draft("__tests__/child.marko_0_status#5/fill", "status/5", ($scope) => _text($scope["#text/1"], $scope.status));
const $input_status = $status;
const $setup__script = _script("__tests__/child.marko_0", ($scope) => _on($scope["#a/0"], "click", function() {
	$status($scope, "loading");
}));
const $setup = $setup__script;
const $input = ($scope, input) => $input_status($scope, input.status);
var child_default = /*@__PURE__*/ _template("__tests__/child.marko", $template, $walks, $setup, $input);

// template.marko
const $template = "<button>open</button><!><!>";
const $walks = " b%c";
let $load_Child_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:child.marko.setup.mjs"));
let $load_Child_tag_input_status = /*@__PURE__*/ _load_signal(($_) => import("./v:child.marko.input_status.mjs"), "ready:__tests__/child.marko");
const $if_content__input_status = /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $load_Child_tag_input_status($scope["#childScope/1"], $scope._.input_status), "__tests__/template.marko_1_input_status#0:4/setup");
const $if_content__setup = ($scope) => {
	$if_content__input_status._($scope);
	$load_Child_setup($scope, $scope["#childScope/1"], $scope["#text/0"]);
};
const $if = /*@__PURE__*/ _if("#text/1", "<!><!><!>", "b%/&", $if_content__setup);
const $open = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_open#5/fill", "open/5", ($scope) => $if($scope, $scope.open ? 0 : 1));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, true);
}));
function $setup($scope) {
	$open($scope, false);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_status($scope, input.status);
const $input_status = /*@__PURE__*/ _const("input_status", $if_content__input_status);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// v:child.marko.setup.js
const _ = [
	$template,
	$walks,
	$setup
];
