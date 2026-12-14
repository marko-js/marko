// tags/text-area.marko
const $if_content__input_note = /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.a, $scope._.e), "c0");
const $input_note = /*@__PURE__*/ _const(4, $if_content__input_note);

// tags/outer.marko
const $input_error = ($scope, input_error) => $input_note($scope.a, input_error);

// template.marko
const $actions_content__input_title = /*@__PURE__*/ _closure_get(7, ($scope) => _text($scope.a, $scope._.f), "a0", 0, "a3", 0);
const $actions_content = _content$1("a1", "<button>send <!></button>", "Db%", $actions_content__input_title);
const $error = /*@__PURE__*/ _fill_let("a4", 6, ($scope) => $input_error($scope.a, $scope.g));
const $setup__script = _script("a2", ($scope) => _on($scope.b, "click", function() {
	$error($scope, $scope.g ? void 0 : "bad");
}));
