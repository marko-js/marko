// template.marko
const $template = "<h1> </h1><!><!>";
const $walks = "D l%c";
const $setup = ($_) => {};
const $if_content__input_label = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_label#1", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $input_label$1($scope["#childScope/0"], $scope._.input_label)));
const $if_content__setup = ($scope) => {
	$if_content__input_label._($scope);
	$if_content__input_start._($scope);
	$setup$1($scope["#childScope/0"]);
	$input_doc($scope["#childScope/0"]);
};
const $if_content__input_start = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_start#2", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $input_start$1($scope["#childScope/0"], $scope._.input_start)));
const $input_label = /*@__PURE__*/ _const("input_label", ($scope) => {
	_text($scope["#text/0"], $scope.input_label);
	$if_content__input_label($scope);
});
const $if = /*@__PURE__*/ _if("#text/1", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($walks$1), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_label($scope, input.label);
	$input_show($scope, input.show);
	$input_start($scope, input.start);
};
const $input_start = /*@__PURE__*/ _const("input_start", $if_content__input_start);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);

// tags/child.marko
const $template = "<!><!><!><!>";
const $walks = "b%b%c";
const $Thing_content__x = /*@__PURE__*/ _fill("__tests__/tags/child.marko/fill/x#4", /*@__PURE__*/ _fill_let("x/3", ($scope) => _text($scope["#text/1"], $scope.x)));
const $Thing_content__input_start = /*@__PURE__*/ _closure_get_setup("__tests__/tags/child.marko/subscribe/input_start#2", "input_start/8", ($scope) => $Thing_content__x($scope, $scope._.input_start));
const $Thing_content__setup__script = _script("__tests__/tags/child.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	$Thing_content__x($scope, +$scope.x + 1);
}));
const $Thing_content__setup = ($scope) => {
	$Thing_content__input_start($scope);
	$Thing_content__input_label($scope);
	$Thing_content__setup__script($scope);
};
const $Thing_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/tags/child.marko/subscribe/input_label#3", "input_label/9", ($scope) => _text($scope["#text/2"], $scope._.input_label));
const $Thing_content = /*@__PURE__*/ _content("__tests__/tags/child.marko/content#0", "<button class=x><!> <!></button>", " D%c%", $Thing_content__setup);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $T = $dynamicTag;
const $Thing = $T;
function $setup($scope) {
	$Thing($scope, { content: $Thing_content($scope) });
}
const $if = /*@__PURE__*/ _if("#text/1", "<section><p>document</p></section>");
const $input_doc = ($scope, input_doc) => $if($scope, input_doc ? 0 : 1);
const $input = ($scope, input) => {
	$input_start($scope, input.start);
	$input_label($scope, input.label);
	$input_doc($scope, input.doc);
};
const $input_start__closure = /*@__PURE__*/ _closure($Thing_content__input_start);
const $input_start = /*@__PURE__*/ _const("input_start", $input_start__closure);
const $input_label__closure = /*@__PURE__*/ _closure($Thing_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template, $walks, $setup, $input);
