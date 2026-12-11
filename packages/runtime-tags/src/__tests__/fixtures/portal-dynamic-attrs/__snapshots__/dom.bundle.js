// template.marko
function $portal_cleanup($scope) {
	const el = document.documentElement;
	const $mask = $scope.S0;
	if ($mask) {
		if ($mask & 1) el.classList.remove("dark");
		if ($mask & 2) el.style.removeProperty("--brand");
		if ($mask & 4) el.removeAttribute("data-mode");
		$scope.S0 = 0;
	}
}
_script("a0", ($scope) => _portal_cleanup($scope, $portal_cleanup));
function $portal_cleanup2($scope) {
	document.body.classList.remove("modal-open");
}
_script("a1", ($scope) => _portal_cleanup($scope, $portal_cleanup2));
function $portal_cleanup3($scope) {
	const el = document.body;
	_portal_class_cleanup($scope, 0, el);
}
_script("a2", ($scope) => _portal_cleanup($scope, $portal_cleanup3));
const $if_content__cls = /*@__PURE__*/ _if_closure(0, 0, ($scope) => _portal_class($scope, 0, document.body, $scope._.h));
const $if_content__setup = ($scope) => {
	$if_content__cls._($scope);
	_portal_cleanup($scope, $portal_cleanup2);
	_portal_class_add(document.body, "modal-open");
	_portal_cleanup($scope, $portal_cleanup3);
};
const $if = /*@__PURE__*/ _if(0, 0, 0, $if_content__setup);
const $open = /*@__PURE__*/ _let(5, ($scope) => {
	_portal_class_item($scope, 0, 1, document.documentElement, "dark", $scope.f);
	_portal_attr($scope, 0, 4, document.documentElement, "data-mode", $scope.f && "on");
	$if($scope, $scope.f ? 0 : 1);
});
const $color = /*@__PURE__*/ _let(6, ($scope) => _portal_style_item($scope, 0, 2, document.documentElement, "--brand", $scope.g));
const $cls = /*@__PURE__*/ _let(7, $if_content__cls);
const $setup__script = _script("a3", ($scope) => {
	_on($scope.b, "click", function() {
		$open($scope, !$scope.f);
	});
	_on($scope.c, "click", function() {
		$color($scope, $scope.g === "red" ? "blue" : "red");
	});
	_on($scope.d, "click", function() {
		$cls($scope, $scope.h === "extra" ? "other" : "extra");
	});
});
