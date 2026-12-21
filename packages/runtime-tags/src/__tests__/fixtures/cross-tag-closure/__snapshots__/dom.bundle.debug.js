// tags/my-let.marko
const $template$2 = "";
const $walks$2 = "";
const $value = /*@__PURE__*/ _let("value/3", ($scope) => _return($scope, $scope.value));
const $input_value = $value;
function $setup$2($scope) {
	_return_change($scope, $valueChange($scope));
}
const $input$1 = ($scope, input) => $input_value($scope, input.value);
const $valueChange = ($scope) => (_new_value) => $value($scope, _new_value);
_resumed["__tests__/tags/my-let.marko/fn/$valueChange#0"] = $valueChange;
var my_let_default = /*@__PURE__*/ _template("__tests__/tags/my-let.marko", "", "", /*@__PURE__*/ _debug_return_setup($setup$2), $input$1);

// tags/my-tag.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = ($_) => {};
const $input_content_direct = /*@__PURE__*/ _dynamic_tag_content("#text/0");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_content = $dynamicTag;
const $input = ($scope, input) => $input_content($scope, input.content);
var my_tag_default = /*@__PURE__*/ _template("__tests__/tags/my-tag.marko", $template$1, "b%c", 0, $input);

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `<!>${_w0}${_w1}<!>`)("", $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => `0${_w0}&b/${_w1}&b`)("", "b%c");
const $mytag_content__count = /*@__PURE__*/ _closure_get("count/4", ($scope) => _text($scope["#text/1"], $scope._.count), 0, "__tests__/template.marko/subscribe/count#3");
const $mytag_content__setup__script = _script("__tests__/template.marko/effect#2", ($scope) => _on($scope["#button/0"], "click", function() {
	_var_change($scope._["#childScope/0"], +$scope._.count + 1, "count");
}));
const $mytag_content__setup = ($scope) => {
	$mytag_content__count($scope);
	$mytag_content__setup__script($scope);
};
const $mytag_content = /*@__PURE__*/ _content("__tests__/template.marko/content#1", "<button> </button>", " D ", $mytag_content__setup);
const $count__closure = /*@__PURE__*/ _closure($mytag_content__count);
const $count = _var_resume("__tests__/template.marko/var/count#0", /*@__PURE__*/ _const("count", $count__closure));
function $setup($scope) {
	$setup$2($scope["#childScope/0"]);
	$input_value($scope["#childScope/0"], 0);
	$input_content_direct($scope["#childScope/2"], $mytag_content($scope));
	_var($scope, "#childScope/0", $count);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
