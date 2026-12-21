// template.marko
const $template = "<output id=out></output><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $for_content__setup__script = _script("__tests__/template.marko/effect#2", ($scope) => _on($scope["#button/0"], "click", function() {
	$scope.f();
}));
const $for_content__setup = $for_content__setup__script;
const $for_content__f = /*@__PURE__*/ _const("f");
const $for_content__$params = $for_content__f;
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<button class=call>call</button>", " ", $for_content__setup, $for_content__$params);
const $input_title = /*@__PURE__*/ _const("input_title", ($scope) => $for($scope, [[{
	go: $go($scope),
	pick: $api
}.pick()]]));
const $input = ($scope, input) => $input_title($scope, input.title);
function $api() {
	return this.go;
}
const $go = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.input_title;
};
_resumed["__tests__/template.marko/fn/$api#1"] = $api;
_resumed["__tests__/template.marko/fn/$go#0"] = $go;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
