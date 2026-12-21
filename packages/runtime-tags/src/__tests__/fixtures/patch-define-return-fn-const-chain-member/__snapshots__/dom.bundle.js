// tags/reader.marko
const $input_fn__OR__input_label__script = _script_patch(_filled_id("b0 e f"), ($scope) => {
	{
		const el = $scope.b;
		el.textContent += (el.fn === $scope.e ? "same;" : "new;") + $scope.f;
		el.fn = $scope.a.onclick = $scope.e;
	}
});
const $input_fn__OR__input_label = /*@__PURE__*/ _or_setup("b1", 6, $input_fn__OR__input_label__script);
const $input_fn = /*@__PURE__*/ _const(4, $input_fn__OR__input_label);

// template.marko
const $r = _var_resume("a1", ($scope, r) => $input_fn($scope.c, r?.go));
const $go = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.c;
};
_resumed[_filled_id("a0 c")] = $go;
