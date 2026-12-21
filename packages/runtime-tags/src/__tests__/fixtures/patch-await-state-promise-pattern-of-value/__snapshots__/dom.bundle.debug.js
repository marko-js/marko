// template.marko
const $template = "<button class=swap>swap</button><!><!>";
const $walks = " b%c";
function load() {
	return Promise.resolve({
		name: "a",
		items: ["i"]
	});
}
const $await_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_label#1", "input_label/6", ($scope) => _text($scope["#text/2"], $scope._.input_label));
const $await_content__setup = $await_content__input_label;
const $await_content__others = ($scope, others) => _text($scope["#text/1"], Object.keys(others).length);
const $await_content__x = ($scope, x) => {
	$await_content__others($scope, (({ name, ...others }) => others)(x));
	_text($scope["#text/0"], x.name);
};
const $await_content__$params = $await_content__x;
const $await_content = /*@__PURE__*/ _await_content("#text/1", "<p><!>:<!>:<!></p>", "D%c%c%", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/1", $await_content__$params);
const $p = /*@__PURE__*/ _fill("__tests__/template.marko/fill/p#2", /*@__PURE__*/ _fill_let("p/5", ($scope) => $await_promise($scope, $scope.p)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$p($scope, Promise.resolve({
		name: "swapped",
		items: ["k"]
	}));
}));
function $setup($scope) {
	$await_content($scope);
	$p($scope, load());
	$setup__script($scope);
}
const $input = ($scope, input) => $input_label($scope, input.label);
const $input_label__closure = /*@__PURE__*/ _closure($await_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
