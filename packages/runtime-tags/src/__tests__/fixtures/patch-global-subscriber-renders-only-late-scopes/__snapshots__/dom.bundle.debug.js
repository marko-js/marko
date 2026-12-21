// tags/show-label.marko
const $template$2 = "<i> </i><u> </u>";
const $walks$2 = "D lD l";
function rendered$1(where, value) {
	console.log(where, value);
	return value;
}
const $setup__$global_label = /*@__PURE__*/ _fill_global("__tests__/tags/show-label.marko/global/$global_label#1", ($scope) => _text($scope["#text/0"], rendered$1("created", $scope.$global.label)), "label");
const $setup__$global_brand__script = _fill_global_resume("__tests__/tags/show-label.marko/effect#0", _script_patch("__tests__/tags/show-label.marko/effect#0", ($scope) => console.log("created effect", $scope.$global.brand)), "brand");
const $setup__$global_brand = /*@__PURE__*/ _fill_global("__tests__/tags/show-label.marko/global/$global_brand#2", ($scope) => {
	_text($scope["#text/1"], rendered$1("created brand", $scope.$global.brand));
	$setup__$global_brand__script($scope);
}, "brand");
function $setup$2($scope) {
	$setup__$global_label($scope);
	$setup__$global_brand($scope);
}
var show_label_default = /*@__PURE__*/ _template("__tests__/tags/show-label.marko", $template$2, $walks$2, $setup$2);

// tags/v:show-label.marko.register-default.js
_resumed["__tests__/tags/show-label.marko"] = show_label_default;

// tags/holder.marko
const $template$1 = "<button></button><!><!>";
const $walks$1 = " b%c";
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1");
const $Tag = _let("Tag/2", ($scope) => $dynamicTag($scope, $scope.Tag));
const $setup__script$1 = _script("__tests__/tags/holder.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$Tag($scope, null);
}));
function $setup$1($scope) {
	$Tag($scope, show_label_default);
	$setup__script$1($scope);
}
var holder_default = /*@__PURE__*/ _template("__tests__/tags/holder.marko", $template$1, $walks$1, $setup$1);

// template.marko
const $template = "<button></button><!><!><!>";
const $walks = " b%b%c";
function rendered(where, value) {
	console.log(where, value);
	return value;
}
const $if_content2__setup = ($scope) => $setup$1($scope["#childScope/0"]);
const $if_content__setup__$global_label = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_label#3", ($scope) => _text($scope["#text/0"], rendered("document", $scope.$global.label)), "label");
const $if_content__setup__$global_brand__script = _fill_global_resume("__tests__/template.marko/effect#1", _script_patch("__tests__/template.marko/effect#1", ($scope) => console.log("document effect", $scope.$global.brand)), "brand");
const $if_content__setup__$global_brand = /*@__PURE__*/ _fill_global("__tests__/template.marko/effect#1", ($scope) => {
	_text($scope["#text/1"], rendered("document brand", $scope.$global.brand));
	$if_content__setup__$global_brand__script($scope);
}, "brand");
const $if_content__setup = ($scope) => {
	$if_content__setup__$global_label($scope);
	$if_content__setup__$global_brand($scope);
};
const $if = /*@__PURE__*/ _if("#text/1", "<em> </em><b> </b>", "D lD ", $if_content__setup);
const $open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#2", /*@__PURE__*/ _fill_let("open/6", ($scope) => $if($scope, $scope.open ? 0 : 1)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, true);
	$setup__script($scope);
}
const $if2 = /*@__PURE__*/ _if("#text/2", /*@__PURE__*/ ((_w0) => `${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `/${_w0}&b`)($walks$1), $if_content2__setup);
const $input_show = ($scope, input_show) => $if2($scope, input_show ? 0 : 1);
const $input = ($scope, input) => $input_show($scope, input.show);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
