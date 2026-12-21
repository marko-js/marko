// template.marko
const $template = "<main><!><!></main>";
const $walks = "D%b%l";
const $setup = ($_) => {};
let $load_Inner_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:inner.marko.setup.mjs"));
let $load_Inner_tag_input_label = /*@__PURE__*/ _load_signal(($_) => import("./v:inner.marko.input_label.mjs"), "ready:__tests__/inner.marko");
let $load_Inner_tag_input_n = /*@__PURE__*/ _load_signal(($_) => import("./v:inner.marko.input_n.mjs"), "ready:__tests__/inner.marko");
let $load_Outer_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:outer.marko.setup.mjs"));
let $load_Outer_tag_input_label = /*@__PURE__*/ _load_signal(($_) => import("./v:outer.marko.input_label.mjs"), "ready:__tests__/outer.marko");
const $if_content2__input_label = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_label#3", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $load_Outer_tag_input_label($scope["#childScope/1"], $scope._.input_label)));
const $if_content2__setup = ($scope) => {
	$if_content2__input_label._($scope);
	$load_Outer_setup($scope, $scope["#childScope/1"], $scope["#text/0"]);
};
const $if_content__input_label = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_label#1", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $load_Inner_tag_input_label($scope["#childScope/1"], $scope._.input_label)));
const $if_content__setup = ($scope) => {
	$if_content__input_label._($scope);
	$load_Inner_setup($scope, $scope["#childScope/1"], $scope["#text/0"]);
	$load_Inner_tag_input_n($scope["#childScope/1"], 9);
};
const $if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%/&", $if_content__setup);
const $input_inner = ($scope, input_inner) => $if($scope, input_inner ? 0 : 1);
const $if2 = /*@__PURE__*/ _if("#text/1", "<!><!><!>", "b%/&", $if_content2__setup);
const $input_outer = ($scope, input_outer) => $if2($scope, input_outer ? 0 : 1);
const $input = ($scope, input) => {
	$input_inner($scope, input.inner);
	$input_label($scope, input.label);
	$input_outer($scope, input.outer);
};
const $input_label = /*@__PURE__*/ _const("input_label", ($scope) => {
	$if_content__input_label($scope);
	$if_content2__input_label($scope);
});
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);

// inner.marko
const $template = "<button class=inner><!>:<!>:<!></button>";
const $walks = " D%c%c%l";
const $count = /*@__PURE__*/ _fill("__tests__/inner.marko/fill/count#1", /*@__PURE__*/ _fill_let("count/8", ($scope) => _text($scope["#text/3"], $scope.count)));
const $setup__script = _script("__tests__/inner.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$count($scope, 0);
	$setup__script($scope);
}
const $input_label = ($scope, input_label) => _text($scope["#text/1"], input_label);
const $input_n = ($scope, input_n) => _text($scope["#text/2"], input_n);
const $input = ($scope, input) => {
	$input_label($scope, input.label);
	$input_n($scope, input.n);
};
var inner_default = /*@__PURE__*/ _template("__tests__/inner.marko", $template, $walks, $setup, $input);

// outer.marko
const $template = "<section><button class=outer> </button><!></section>";
const $walks = "D D l%/&l";
let $load_Inner_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:inner.marko.setup.mjs"));
let $load_Inner_tag_input_label = /*@__PURE__*/ _load_signal(($_) => import("./v:inner.marko.input_label.mjs"), "ready:__tests__/inner.marko");
let $load_Inner_tag_input_n = /*@__PURE__*/ _load_signal(($_) => import("./v:inner.marko.input_n.mjs"), "ready:__tests__/inner.marko");
const $n = /*@__PURE__*/ _fill("__tests__/outer.marko/fill/n#1", /*@__PURE__*/ _fill_let("n/7", ($scope) => {
	_text($scope["#text/1"], $scope.n);
	$load_Inner_tag_input_n($scope["#childScope/3"], $scope.n);
}));
const $setup__script = _script("__tests__/outer.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup($scope) {
	$load_Inner_setup($scope, $scope["#childScope/3"], $scope["#text/2"]);
	$n($scope, 0);
	$setup__script($scope);
}
const $input_label = ($scope, input_label) => $load_Inner_tag_input_label($scope["#childScope/3"], input_label);
const $input = ($scope, input) => $input_label($scope, input.label);
var outer_default = /*@__PURE__*/ _template("__tests__/outer.marko", $template, $walks, $setup, $input);

// v:inner.marko.setup.js
const _ = [
	$template,
	$walks,
	$setup
];

// v:outer.marko.setup.js
const _ = [
	$template,
	$walks,
	$setup
];
