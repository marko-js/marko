// template.marko
const $catch_content2__$params = ($scope, err) => _text($scope.a, err?.message);
const $catch_content2 = _content$1("a2", "nested <!>", "b%", 0, $catch_content2__$params);
const $catch_content = _content$1("a7", "<s>caught</s>");
const $placeholder_content__waited = _let(2, ($scope) => _text($scope.b, $scope.c));
const $placeholder_content__setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$placeholder_content__waited($scope, +$scope.c + 1);
}));
const $placeholder_content__setup = ($scope) => {
	$placeholder_content__waited($scope, 0);
	$placeholder_content__setup__script($scope);
};
const $placeholder_content = _content$1("a6", "<button>loading <!></button>", " Db%", $placeholder_content__setup);
