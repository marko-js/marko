// template.marko
const $template = "<pre></pre><button>+</button>";
const $walks = " b b";
const $s2__script = _script("__tests__/template.marko/effect/s#2", ($scope) => _debug_el_read($scope["#pre/0"]).textContent = String($scope.s.get()));
const $s2 = /*@__PURE__*/ _fill("__tests__/template.marko/fill/s#3", /*@__PURE__*/ _fill_let("s/5", ($scope) => {
	$s_n($scope, $scope.s?.n);
	$s_get($scope, $scope.s?.get);
	$s2__script($scope);
}));
const $s_n = /*@__PURE__*/ _const("s_n");
const $s_get = /*@__PURE__*/ _const("s_get");
const $input_x = /*@__PURE__*/ _const("input_x", ($scope) => $s2($scope, {
	n: 1,
	get: $s($scope)
}));
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/1"], "click", function() {
	$s2($scope, {
		n: $scope.s_n + 1,
		get: $scope.s_get
	});
}));
const $setup = $setup__script;
const $input = ($scope, input) => $input_x($scope, input.x);
const $s = ($scope) => () => $scope.s_n + $scope.input_x;
_resumed["__tests__/template.marko/fn/$s#0"] = $s;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
