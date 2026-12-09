// tags/reader.marko
const $input_fn__OR__input_label__script = _script_patch("b0 e f", ($scope) => {
	{
		const el = $scope.b;
		el.textContent += (el.fn === $scope.e ? "same;" : "new;") + $scope.f;
		el.fn = $scope.a.onclick = $scope.e;
	}
});
const $input_fn__OR__input_label = /*@__PURE__*/ _or(6, $input_fn__OR__input_label__script, "b1");
const $input_fn = /*@__PURE__*/ _const(4, $input_fn__OR__input_label);

// template.marko
const $r = _var_resume("a2", ($scope, r) => $input_fn($scope.c, r?.go));
const $go = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.c;
};
_bind_resume("a0 c", $go);
