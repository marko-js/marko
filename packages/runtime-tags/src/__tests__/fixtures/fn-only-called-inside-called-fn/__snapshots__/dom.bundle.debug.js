// template.marko
const $template = "<output id=out></output><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $for_content__setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	document.getElementById("out").textContent = $scope.v;
}));
const $for_content__setup = $for_content__setup__script;
const $for_content__v = /*@__PURE__*/ _const("v");
const $for_content__$params = $for_content__v;
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<button class=call>call</button>", " ", $for_content__setup, $for_content__$params);
const $get = /*@__PURE__*/ _const("get", ($scope) => $for($scope, [[(() => $scope.get())()]]));
const $input_title = /*@__PURE__*/ _const("input_title", ($scope) => $get($scope, () => "v:" + $scope.input_title));
const $input = ($scope, input) => $input_title($scope, input.title);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
