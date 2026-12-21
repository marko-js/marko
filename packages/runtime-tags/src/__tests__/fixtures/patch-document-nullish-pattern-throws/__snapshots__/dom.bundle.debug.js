// tags/card.marko
const $template$1 = "<i><!>:<!></i>";
const $walks$1 = "D%c%l";
const $setup$1 = ($_) => {};
const $pattern2 = ($scope, $pattern) => {
	$others($scope, (({ id, ...others }) => others)($pattern));
	_text($scope["#text/0"], $pattern.id);
};
const $others = ($scope, others) => _text($scope["#text/1"], Object.keys(others).length);
const $input_item$1 = $pattern2;
const $input$1 = ($scope, input) => $input_item$1($scope, input.item);
var card_default = /*@__PURE__*/ _template("__tests__/tags/card.marko", $template$1, $walks$1, 0, $input$1);

// template.marko
const $Row_content__walks = "D l";
const $Row_content__template = "<i> </i>";
const $template = "<!><!><!><!>";
const $walks = "b%b%c";
const $catch_content2 = _content_resume("__tests__/template.marko/content#4", "<b>param</b>");
const $catch_content = _content_resume("__tests__/template.marko/content#3", "<b>rest</b>");
const $Row_content__id = ($scope, id) => _text($scope["#text/0"], id);
const $Row_content__tag_param_ = ($scope, $temp) => $Row_content__id($scope, $temp.id);
const $Row_content__$params = ($scope, $params2) => $Row_content__tag_param_($scope, $params2[0]);
const $try_content2__input_item = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_item#1", "input_item/5", ($scope) => $Row_content__tag_param_($scope["#childScope/0"], $scope._.input_item));
const $try_content2__setup = $try_content2__input_item;
const $try_content__input_item = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_item#0", "input_item/5", ($scope) => $input_item$1($scope["#childScope/0"], $scope._.input_item));
const $try_content__setup = $try_content__input_item;
const $try = /*@__PURE__*/ _try("#text/0", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1), $try_content__setup, 0, $catch_content);
const $try2 = /*@__PURE__*/ _try("#text/1", $Row_content__template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Row_content__walks), $try_content2__setup, 0, $catch_content2);
function $setup($scope) {
	$try($scope);
	$try2($scope);
}
const $input = ($scope, input) => $input_item($scope, input.item);
const $input_item__closure = /*@__PURE__*/ _closure($try_content__input_item, $try_content2__input_item);
const $input_item = /*@__PURE__*/ _const("input_item", $input_item__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
