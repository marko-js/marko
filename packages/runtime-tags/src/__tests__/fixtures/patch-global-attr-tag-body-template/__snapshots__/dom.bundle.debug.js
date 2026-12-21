// tags/other.marko
const $template$2 = "<i>user=<!></i>";
const $walks$2 = "Db%l";
const $setup__$global_user = /*@__PURE__*/ _fill_global("__tests__/tags/other.marko/global/$global_user#0", ($scope) => _text($scope["#text/0"], $scope.$global.user), "user");
const $setup$2 = $setup__$global_user;
var other_default = /*@__PURE__*/ _template("__tests__/tags/other.marko", $template$2, $walks$2, $setup$2);

// tags/child.marko
const $template$1 = "<div><!><b> </b></div>";
const $walks$1 = "D%bD m";
const $setup$1 = ($_) => {};
const $input_item_direct = /*@__PURE__*/ _dynamic_tag_content("#text/0");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_item = $dynamicTag;
const $input_n = ($scope, input_n) => _text($scope["#text/1"], input_n);
const $input = ($scope, input) => {
	$input_item($scope, input.item);
	$input_n($scope, input.n);
};
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$1, $walks$1, 0, $input);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<button>+</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}& b`)($walks$1);
const $item_content__setup = ($scope) => $setup$2($scope["#childScope/0"]);
const $item_content = /*@__PURE__*/ _content("__tests__/template.marko/content#1", $template$2, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$2), $item_content__setup);
const $count = /*@__PURE__*/ _fill("__tests__/template.marko/fill/count#2", /*@__PURE__*/ _fill_let("count/2", ($scope) => $input_n($scope["#childScope/0"], $scope.count)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$input_item($scope["#childScope/0"], attrTag({ content: $item_content($scope) }));
	$count($scope, 0);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
