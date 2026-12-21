// template.marko
const $template = "<output id=out></output><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $for_content__setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	document.getElementById("out").textContent = typeof $scope.f === "function" ? $scope.f() : "result";
}));
const $for_content__setup = $for_content__setup__script;
const $for_content__f = /*@__PURE__*/ _const("f");
const $for_content__$params = $for_content__f;
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<button class=call>call</button>", " ", $for_content__setup, $for_content__$params);
const $get2 = ($scope, get) => $for($scope, [[get, get()]]);
const $input_title = /*@__PURE__*/ _const("input_title", ($scope) => $get2($scope, $get($scope)));
const $input = ($scope, input) => $input_title($scope, input.title);
const $get = ($scope) => () => "v:" + $scope.input_title;
_resumed["__tests__/template.marko/fn/$get#0"] = $get;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
