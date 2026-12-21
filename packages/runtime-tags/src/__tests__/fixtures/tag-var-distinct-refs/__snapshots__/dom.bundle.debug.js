// template.marko
const $template = "<div>first</div><div>second</div>";
const $walks = " b b";
const $a_getter = _el_resume("__tests__/template.marko/getter/a#0", "#div/0");
const $b_getter = _el_resume("__tests__/template.marko/getter/b#1", "#div/1");
const $box__script = _script("__tests__/template.marko/effect/box#2", ($scope) => {
	_debug_el_read($scope["#div/0"]).dataset.ref = "a";
	_debug_el_read($scope["#div/1"]).dataset.ref = "b";
	console.log($scope.box.a() === $scope.box.b() ? "SAME" : "distinct");
});
const $box = /*@__PURE__*/ _const("box", $box__script);
function $setup($scope) {
	$box($scope, {
		a: $a_getter($scope),
		b: $b_getter($scope)
	});
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
