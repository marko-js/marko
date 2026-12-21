// template.marko
const $Panel_content__walks = "b%c";
const $Panel_content__template = "<!><!><!>";
const $template = /*@__PURE__*/ ((_w0, _w1) => `<main>${_w0}${_w1}<button>+</button></main>`)($Panel_content__template, $Panel_content__template);
const $walks = /*@__PURE__*/ ((_w0, _w1) => `D/${_w0}&/${_w1}& l`)($Panel_content__walks, $Panel_content__walks);
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content__body = /*@__PURE__*/ _register("__tests__/template.marko/setup/body#9", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__dynamicTag($scope, $scope._.body)));
const $if_content__setup = $if_content__body;
const $Panel_content__if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%", $if_content__setup);
const $Panel_content__open = ($scope, open) => $Panel_content__if($scope, open ? 0 : 1);
const $Panel_content__tag_input_body = /*@__PURE__*/ _const("body", $if_content__body);
const $Panel_content__$params = ($scope, $params2) => $Panel_content__$temp($scope, $params2[0]);
const $Panel_content__$temp = ($scope, $temp) => {
	$Panel_content__open($scope, $temp.open);
	$Panel_content__tag_input_body($scope, $temp.body);
};
const $body_content2__input_title = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_title#4", "input_title/8", ($scope) => _text($scope["#text/0"], $scope._.input_title), 0, "__tests__/template.marko/subscribers/input_title#7", 1);
const $body_content2__setup = $body_content2__input_title;
const $body_content2 = _content_resume("__tests__/template.marko/content#3", "<strong> </strong>", "D ", $body_content2__setup);
const $body_content__input_title = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_title#2", "input_title/8", ($scope) => _text($scope["#text/0"], $scope._.input_title), 0, "__tests__/template.marko/subscribers/input_title#7", 0);
const $body_content__setup = $body_content__input_title;
const $body_content = _content_resume("__tests__/template.marko/content#1", "<em> </em>", "D ", $body_content__setup);
const $count = /*@__PURE__*/ _fill("__tests__/template.marko/fill/count#6", /*@__PURE__*/ _fill_let("count/7", ($scope) => $Panel_content__open($scope["#childScope/0"], $scope.count % 2 === 0)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/2"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$Panel_content__tag_input_body($scope["#childScope/0"], attrTag({ content: $body_content($scope) }));
	$Panel_content__tag_input_body($scope["#childScope/1"], attrTag({ content: $body_content2($scope) }));
	$count($scope, 0);
	$setup__script($scope);
}
const $input_open = ($scope, input_open) => $Panel_content__open($scope["#childScope/1"], input_open);
const $input = ($scope, input) => {
	$input_title($scope, input.title);
	$input_open($scope, input.open);
};
const $input_title__closure = /*@__PURE__*/ _closure($body_content__input_title, $body_content2__input_title);
const $input_title = /*@__PURE__*/ _const("input_title", $input_title__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
