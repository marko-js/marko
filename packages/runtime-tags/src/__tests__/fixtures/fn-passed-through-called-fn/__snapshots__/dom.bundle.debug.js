// template.marko
const $template = "<output id=out></output><!><!>";
const $walks = "b%c";
const $for_content__setup__script = _script("__tests__/template.marko/effect#2", ($scope) => _on($scope["#button/0"], "click", function() {
	$scope.f();
}));
const $for_content__setup = $for_content__setup__script;
const $for_content__f = /*@__PURE__*/ _const("f");
const $for_content__$params = $for_content__f;
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<button class=call>call</button>", " ", $for_content__setup, $for_content__$params);
const $kept = ($scope, kept) => $for($scope, [[kept()]]);
const $go__OR__keep = /*@__PURE__*/ _or(6, ($scope) => $kept($scope, $scope.keep($scope.go)));
const $go2 = /*@__PURE__*/ _const("go", $go__OR__keep);
const $input_title = /*@__PURE__*/ _const("input_title", ($scope) => $go2($scope, $go($scope)));
const $keep2 = /*@__PURE__*/ _const("keep", $go__OR__keep);
function $setup($scope) {
	$keep2($scope, $keep);
}
const $input = ($scope, input) => $input_title($scope, input.title);
const $go = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.input_title;
};
function $keep(f) {
	return () => f;
}
_resumed["__tests__/template.marko/fn/$go#0"] = $go;
_resumed["__tests__/template.marko/fn/$keep#1"] = $keep;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
