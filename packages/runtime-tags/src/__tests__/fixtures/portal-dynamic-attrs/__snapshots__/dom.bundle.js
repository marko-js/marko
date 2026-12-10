// template.marko
_script("a0", ($scope) => {
	if ($scope.f) _portal_seed($scope, 0, document.documentElement, (e) => e.classList.remove("dark"));
	if ($scope.g) _portal_seed($scope, 1, document.documentElement, (e) => e.style.removeProperty("--brand"));
	if ($scope.f && "on") _portal_seed($scope, 2, document.documentElement, (e) => e.removeAttribute("data-mode"));
});
_script("a1", ($scope) => {
	_portal_seed($scope, 0, document.body, (e) => e.classList.remove("modal-open"));
});
_script("a2", ($scope) => {
	_portal_class_resume($scope, 1, document.body, $scope._.h);
});
const $if_content__cls = /*@__PURE__*/ _if_closure(0, 0, ($scope) => _portal_class($scope, 1, document.body, $scope._.h));
const $if_content__setup = ($scope) => {
	$if_content__cls._($scope);
	_portal_class_item($scope, 0, document.body, "modal-open", 1);
};
const $if = /*@__PURE__*/ _if(0, 0, 0, $if_content__setup);
const $open = /*@__PURE__*/ _let(5, ($scope) => {
	_portal_class_item($scope, 0, document.documentElement, "dark", $scope.f);
	_portal_attr($scope, 2, document.documentElement, "data-mode", $scope.f && "on");
	$if($scope, $scope.f ? 0 : 1);
});
const $color = /*@__PURE__*/ _let(6, ($scope) => _portal_style_item($scope, 1, document.documentElement, "--brand", $scope.g));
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
