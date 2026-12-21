// tags/wrap.marko
const $template$1 = "<div><!></div>";
const $walks$1 = "D%l";
const $setup$1 = ($_) => {};
const $input_content_direct = /*@__PURE__*/ _dynamic_tag_content("#text/0");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_content = $dynamicTag;
const $input$1 = ($scope, input) => $input_content($scope, input.content);
var wrap_default = /*@__PURE__*/ _template("__tests__/tags/wrap.marko", $template$1, "D%l", 0, $input$1);

// template.marko
const $template = "<!><!><button> </button>";
const $walks = "b%b D l";
const $wrap_content__value = _var_resume("__tests__/template.marko/var/value#3", ($scope, value) => _text($scope["#text/2"], value));
const $wrap_content__setup = ($scope) => {
	$scope["#childScope/0"]._ = $scope._._;
	$Thing_content__setup($scope["#childScope/0"]);
	_var($scope, "#childScope/0", $wrap_content__value);
};
const $wrap_content = /*@__PURE__*/ _content("__tests__/template.marko/content#4", "<span> </span>", "0&D ", $wrap_content__setup);
const $if_content__setup = ($scope) => $input_content_direct($scope["#childScope/0"], $wrap_content($scope));
const $Thing_content__n = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/n#2", "n/7", ($scope) => _return($scope, $scope._.n));
const $Thing_content__setup = $Thing_content__n;
const $n__closure = /*@__PURE__*/ _closure($Thing_content__n);
const $n = /*@__PURE__*/ _fill("__tests__/template.marko/fill/n#5", /*@__PURE__*/ _fill_let("n/6", ($scope) => {
	_text($scope["#text/2"], $scope.n);
	$n__closure($scope);
}));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup($scope) {
	$n($scope, 1);
	$setup__script($scope);
}
const $if = /*@__PURE__*/ _if("#text/0", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D%l"), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => $input_show($scope, input.show);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
