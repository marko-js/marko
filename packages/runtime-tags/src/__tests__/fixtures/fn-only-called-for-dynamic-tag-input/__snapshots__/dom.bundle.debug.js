// template.marko
const $template = "<output id=out></output><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_plain__OR__get = /*@__PURE__*/ _or(6, ($scope) => $dynamicTag($scope, $scope.input_plain ? null : reader_default, ($_) => ({ value: $scope.get() })));
const $get2 = /*@__PURE__*/ _const("get", $input_plain__OR__get);
const $input_title = /*@__PURE__*/ _const("input_title", ($scope) => $get2($scope, $get($scope)));
const $input_plain = /*@__PURE__*/ _const("input_plain", $input_plain__OR__get);
const $input = ($scope, input) => {
	$input_title($scope, input.title);
	$input_plain($scope, input.plain);
};
const $get = ($scope) => () => "v:" + $scope.input_title;
_resumed["__tests__/template.marko/fn/$get#0"] = $get;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);

// tags/reader.marko
const $template = "<button class=call>call</button>";
const $walks = " b";
const $setup__script = _script("__tests__/tags/reader.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	document.getElementById("out").textContent = $scope.input_value;
}));
const $setup = $setup__script;
const $input = ($scope, input) => $input_value($scope, input.value);
const $input_value = /*@__PURE__*/ _const("input_value");
var reader_default = /*@__PURE__*/ _template("__tests__/tags/reader.marko", $template, " b", $setup, $input);
