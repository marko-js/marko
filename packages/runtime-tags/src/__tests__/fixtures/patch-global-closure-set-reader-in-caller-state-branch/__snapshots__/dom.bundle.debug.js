// tags/wrap.marko
const $template$2 = "<div><!></div>";
const $walks$2 = "D%l";
const $setup$2 = ($_) => {};
const $input_content_direct = /*@__PURE__*/ _dynamic_tag_content("#text/0");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_content = $dynamicTag;
const $input$1 = ($scope, input) => $input_content($scope, input.content);
var wrap_default = /*@__PURE__*/ _template("__tests__/tags/wrap.marko", $template$2, "D%l", 0, $input$1);

// tags/panel.marko
const $D_content__walks = "b%c";
const $D_content__template = "<!><!><!>";
const $template$1 = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($D_content__template);
const $walks$1 = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($D_content__walks);
const $wrap_content__z = /*@__PURE__*/ _closure_get_setup("__tests__/tags/panel.marko/subscribe/z#3", "z/6", ($scope) => _text($scope["#text/0"], $scope._._.z), ($scope) => $scope._._, "__tests__/tags/panel.marko/subscribers/z#6", 0);
const $wrap_content__setup = $wrap_content__z;
const $wrap_content = /*@__PURE__*/ _content("__tests__/tags/panel.marko/content#2", "<em> </em>", "D ", $wrap_content__setup);
const $if_content__setup = ($scope) => $input_content_direct($scope["#childScope/0"], $wrap_content($scope));
const $D_content__if = /*@__PURE__*/ _if("#text/0", $template$2, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D%l"), $if_content__setup);
const $D_content__input_show = /*@__PURE__*/ _closure_get_setup("__tests__/tags/panel.marko/subscribe/input_show#1", "input_show/4", ($scope) => $D_content__if($scope, $scope._.input_show ? 0 : 1));
const $D_content__setup = $D_content__input_show;
const $D_content__z__closure = /*@__PURE__*/ _closure($wrap_content__z);
const $D_content__z = /*@__PURE__*/ _const("z", $D_content__z__closure);
const $D_content__v__$global_brand = /*@__PURE__*/ _fill_global("__tests__/tags/panel.marko/global/$global_brand#4", /*@__PURE__*/ _global_or(4, ($scope) => $D_content__z($scope, $scope.v + _debug_global_read($scope.$global, "brand"))), "brand");
const $D_content__v = /*@__PURE__*/ _const("v", $D_content__v__$global_brand);
const $D_content__$params = ($scope, $params2) => $D_content__$temp($scope, $params2[0]);
const $D_content__$temp = ($scope, $temp) => $D_content__v($scope, $temp.v);
function $setup$1($scope) {
	$scope["#childScope/0"]._ = $scope;
	$D_content__setup($scope["#childScope/0"]);
	$D_content__v($scope["#childScope/0"], "x");
}
const $input = ($scope, input) => $input_show($scope, input.show);
const $input_show__closure = /*@__PURE__*/ _closure($D_content__input_show);
const $input_show = /*@__PURE__*/ _const("input_show", $input_show__closure);
var panel_default = /*@__PURE__*/ _template("__tests__/tags/panel.marko", $template$1, $walks$1, $setup$1, $input);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<button class=toggle>toggle</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}& b`)($walks$1);
const $show = /*@__PURE__*/ _fill("__tests__/template.marko/fill/show#1", /*@__PURE__*/ _fill_let("show/2", ($scope) => $input_show($scope["#childScope/0"], $scope.show)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$show($scope, !$scope.show);
}));
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$show($scope, true);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
