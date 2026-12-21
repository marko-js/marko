// template.marko
const $template = "<output id=out></output><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $for_content__setup__script = _script("__tests__/template.marko/effect#2", ($scope) => _on($scope["#button/0"], "click", function() {
	document.getElementById("out").textContent = $scope.f();
}));
const $for_content__setup = $for_content__setup__script;
const $for_content__f = /*@__PURE__*/ _const("f");
const $for_content__$params = $for_content__f;
const $Def = ($scope, Def) => $for($scope, [[Def.onGet()]]);
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<button class=call>call</button>", " ", $for_content__setup, $for_content__$params);
const $input_title = /*@__PURE__*/ _const("input_title", ($scope) => $Def($scope, {
	onRead: $onRead($scope),
	onGet: $onGet
}));
const $input = ($scope, input) => $input_title($scope, input.title);
function $onGet() {
	return this.onRead;
}
const $onRead = ($scope) => () => "v:" + $scope.input_title;
_resumed["__tests__/template.marko/fn/$onGet#1"] = $onGet;
_resumed["__tests__/template.marko/fn/$onRead#0"] = $onRead;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
