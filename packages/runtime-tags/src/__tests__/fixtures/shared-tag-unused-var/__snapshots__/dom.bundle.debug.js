// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `${_w0}${_w1}`)($template$1, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => `/${_w0}&/${_w1}&`)("D l", "D l");
function $setup($scope) {
	$input($scope["#childScope/0"], { name: "a" });
	$input($scope["#childScope/1"], { name: "b" });
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

// tags/tracker.marko
const $template = "<span> </span>";
const $walks = "D l";
const $setup = ($_) => {};
const $shared_content__attrs_name__script = _script("__tests__/tags/tracker.marko_1_attrs_name#2", ($scope) => console.log(`tracking ${$scope.attrs_name}`));
const $shared_content__attrs_name = /*@__PURE__*/ _const("attrs_name", ($scope) => {
	_return($scope, $scope.attrs_name);
	$shared_content__attrs_name__script($scope);
});
const $shared_content__$params = ($scope, attrs) => $shared_content__attrs_name($scope, attrs?.name);
const $shared = /*@__PURE__*/ _shared("#shared/1", "__tests__/tags/tracker.marko_0_#shared#1/shared", 0, 0, 0, 0, $shared_content__$params);
const $input = ($scope, input) => {
	_text($scope["#text/0"], input.name);
	$shared($scope, ($_) => ({ ...input }));
};
var tracker_default = /*@__PURE__*/ _template("__tests__/tags/tracker.marko", $template, "D l", 0, $input);
