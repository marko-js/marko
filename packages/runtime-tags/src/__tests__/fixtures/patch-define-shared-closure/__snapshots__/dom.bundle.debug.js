// tags/counter.marko
const $template$1 = "<button>+</button><!><!>";
const $walks$1 = " b%c";
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1");
const $input_content__OR__count = /*@__PURE__*/ _or_setup("__tests__/tags/counter.marko/setup/input_content+count#2", 6, ($scope) => $dynamicTag($scope, $scope.input_content, ($_) => ({ value: $scope.count })));
const $count$1 = /*@__PURE__*/ _fill("__tests__/tags/counter.marko/fill/count#1", /*@__PURE__*/ _fill_let("count/5", $input_content__OR__count));
const $setup__script$1 = _script("__tests__/tags/counter.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$count$1($scope, +$scope.count + 1);
}));
function $setup$1($scope) {
	$count$1($scope, 10);
	$setup__script$1($scope);
}
const $input_content = /*@__PURE__*/ _const("input_content", $input_content__OR__count);
const $input$1 = ($scope, input) => $input_content($scope, input.content);
var counter_default = /*@__PURE__*/ _template("__tests__/tags/counter.marko", $template$1, $walks$1, $setup$1, $input$1);

// template.marko
const $Label_content__walks = "D l";
const $Label_content__template = "<b> </b>";
const $template = /*@__PURE__*/ ((_w0, _w1) => `<button>+</button>${_w0}${_w1}<!>`)($Label_content__template, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => ` b/${_w0}&/${_w1}&b`)($Label_content__walks, $walks$1);
const $counter_content__input_show__OR__value = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_show+value#8", 4, ($scope) => _text($scope["#text/0"], $scope._.input_show ? $scope.value : "-"));
const $counter_content__input_show = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_show#4", "input_show/7", $counter_content__input_show__OR__value, 0, "__tests__/template.marko/subscribers/input_show#7", 1);
const $counter_content__setup = $counter_content__input_show;
const $counter_content__value = /*@__PURE__*/ _const("value", $counter_content__input_show__OR__value);
const $counter_content__$params = ($scope, $params3) => $counter_content__value($scope, $params3[0].value);
const $counter_content = _content_resume("__tests__/template.marko/content#3", "<i> </i>", "D ", $counter_content__setup, $counter_content__$params);
const $Label_content__input_show__OR__value = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_show+value#6", 4, ($scope) => _text($scope["#text/0"], $scope._.input_show ? $scope.value : "-"));
const $Label_content__input_show = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_show#2", "input_show/7", $Label_content__input_show__OR__value);
const $Label_content__setup = $Label_content__input_show;
const $Label_content__value = /*@__PURE__*/ _const("value", $Label_content__input_show__OR__value);
const $Label_content__$params = ($scope, $params2) => $Label_content__$temp($scope, $params2[0]);
const $Label_content__$temp = ($scope, $temp) => $Label_content__value($scope, $temp.value);
const $count = /*@__PURE__*/ _fill("__tests__/template.marko/fill/count#5", /*@__PURE__*/ _fill_let("count/6", ($scope) => $Label_content__value($scope["#childScope/1"], $scope.count)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$scope["#childScope/1"]._ = $scope;
	$Label_content__setup($scope["#childScope/1"]);
	$setup$1($scope["#childScope/2"]);
	$input_content($scope["#childScope/2"], $counter_content($scope));
	$count($scope, 0);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_show($scope, input.show);
const $input_show__closure = /*@__PURE__*/ _closure($Label_content__input_show, $counter_content__input_show);
const $input_show = /*@__PURE__*/ _const("input_show", $input_show__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
