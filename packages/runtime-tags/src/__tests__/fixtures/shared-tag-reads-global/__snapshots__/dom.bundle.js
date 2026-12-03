// tags/locale.marko
const $shared_content__locale = /*@__PURE__*/ _let(0, ($scope) => _return($scope, $scope.a));
const $locale = _shared_var_resume("b2", ($scope, locale) => _text($scope.b, locale), 2);
const $setup__script = _script("b3", ($scope) => _on($scope.a, "click", function() {
	_var_change($scope["Ac"], "fr");
}));
const $valueChange = ($scope) => function(next) {
	$shared_content__locale($scope, next);
};
_resumed.b0 = $valueChange;
