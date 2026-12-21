// child.marko
const $template = "<button><!>:<!></button>";
const $walks = " D%c%l";
const $count = /*@__PURE__*/ _fill("__tests__/child.marko/fill/count#1", /*@__PURE__*/ _fill_let("count/6", ($scope) => _text($scope["#text/2"], $scope.count)));
const $setup__script = _script("__tests__/child.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$count($scope, 0);
	$setup__script($scope);
}
const $input_label = ($scope, input_label) => _text($scope["#text/1"], input_label);
const $input = ($scope, input) => $input_label($scope, input.label);
var child_default = /*@__PURE__*/ _template("__tests__/child.marko", $template, $walks, $setup, $input);

// template.marko
const $template = "<main></main>";
const $walks = " b";
const $setup = ($_) => {};
let $load_Child_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:child.marko.setup.mjs"));
let $load_Child_tag_input_label = /*@__PURE__*/ _load_signal(($_) => import("./v:child.marko.input_label.mjs"), "ready:__tests__/child.marko");
const $await_content__$params = ($scope, value) => _text($scope["#text/0"], value);
const $if_content__input_label = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_label#1", /*@__PURE__*/ _if_closure("#main/0", 0, ($scope) => $load_Child_tag_input_label($scope["#childScope/1"], $scope._.input_label)));
const $if_content__setup = ($scope) => {
	$if_content__input_label._($scope);
	$if_content__input_later._($scope);
	$load_Child_setup($scope, $scope["#childScope/1"], $scope["#text/0"]);
	$await_content($scope);
};
const $await_content = /*@__PURE__*/ _await_content("#text/2", "<p> </p>", "D ");
const $if_content__await_promise = /*@__PURE__*/ _await_promise("#text/2", $await_content__$params);
const $if_content__input_later = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_later#2", /*@__PURE__*/ _if_closure("#main/0", 0, ($scope) => $if_content__await_promise($scope, $scope._.input_later)));
const $if = /*@__PURE__*/ _if("#main/0", "<!><!><!><!>", "b%/&b%", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_label($scope, input.label);
	$input_later($scope, input.later);
};
const $input_label = /*@__PURE__*/ _const("input_label", $if_content__input_label);
const $input_later = /*@__PURE__*/ _const("input_later", $if_content__input_later);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, " b", 0, $input);

// v:child.marko.setup.js
const _ = [
	$template,
	$walks,
	$setup
];
