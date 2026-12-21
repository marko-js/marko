// template.marko
const $template = "<output id=out></output><!><button class=call>call</button>";
const $walks = "b%b b";
const $for_content__$params = ($scope, v) => _text($scope["#text/0"], v);
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<span> </span>", "D ", 0, $for_content__$params);
const $get2 = /*@__PURE__*/ _const("get", ($scope) => $for($scope, [[$scope.get()]]));
const $input_title = /*@__PURE__*/ _const("input_title", ($scope) => $get2($scope, $get($scope)));
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/1"], "click", function() {
	document.getElementById("out").textContent = $scope.get();
}));
const $setup = $setup__script;
const $input = ($scope, input) => $input_title($scope, input.title);
const $get = ($scope) => () => "v:" + $scope.input_title;
_resumed["__tests__/template.marko/fn/$get#0"] = $get;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
