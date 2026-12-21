// template.marko
const $template = "<output id=out></output><!><!>";
const $walks = "b%c";
const go = $go;
const $for_content__setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	$scope.f();
}));
const $for_content__setup = $for_content__setup__script;
const $for_content__f = /*@__PURE__*/ _const("f");
const $for_content__$params = $for_content__f;
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<button class=call>call</button>", " ", $for_content__setup, $for_content__$params);
function $setup($scope) {
	$for($scope, [[(() => go)()]]);
}
function $go() {
	document.getElementById("out").textContent = "v:a";
}
_resumed["__tests__/template.marko/fn/$go#0"] = $go;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup);
