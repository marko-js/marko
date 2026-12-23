// template.marko
const $Item_content__walks = "D l";
const $Item_content__template = "<p> </p>";
const $template = /*@__PURE__*/ ((_w0) => `<button> </button>${_w0}`)($Item_content__template);
const $walks = /*@__PURE__*/ ((_w0) => ` D l/${_w0}&`)($Item_content__walks);
const $Item_content__rest_icon_label = ($scope, rest_icon_label) => _text($scope["#text/0"], String(rest_icon_label));
const $Item_content__tag_input_icon = ($scope, rest_icon) => $Item_content__rest_icon_label($scope, rest_icon?.label);
const $Item_content__$params = ($scope, $params2) => $Item_content__$temp($scope, $params2[0]);
const $Item_content__$temp = ($scope, $temp) => $Item_content__rest($scope, (({ icon, ...rest }) => rest)($temp));
const $Item_content__rest = ($scope, rest) => $Item_content__tag_input_icon($scope, rest.icon);
const $name = /*@__PURE__*/ _let("name/3", ($scope) => _text($scope["#text/1"], $scope.name));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$name($scope, $scope.name + "!");
}));
function $setup($scope) {
	$Item_content__tag_input_icon($scope["#childScope/2"]);
	$name($scope, "Ann");
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
