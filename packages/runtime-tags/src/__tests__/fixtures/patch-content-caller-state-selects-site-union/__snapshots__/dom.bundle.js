// tags/wrap.marko
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__input_body = /*@__PURE__*/ _if_closure(0, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.f), "c0");
const $if = /*@__PURE__*/ _if(0, "<section><!></section>", "D%", $if_content__input_body);
const $input_open = ($scope, input_open) => $if($scope, input_open ? 0 : 1);

// tags/text-area.marko
const $body_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $body_content__input_actions = /*@__PURE__*/ _closure_get(7, ($scope) => $body_content__dynamicTag($scope, $scope._.g), "b0", 0, "b2", 0);
const $body_content = _content$1("b1", "<!><!><!>", "b%", $body_content__input_actions);
const $input_error = ($scope, input_error) => {
	_text($scope.a, input_error);
	$input_open($scope.b, input_error);
};

// template.marko
const $actions_content__input_title = /*@__PURE__*/ _closure_get(7, ($scope) => _text($scope.a, $scope._.f), "a0", 0, "a3", 0);
const $actions_content = _content$1("a1", "<em>send <!></em>", "Db%", $actions_content__input_title);
const $error = /*@__PURE__*/ _fill_let("a4", 6, ($scope) => $input_error($scope.a, $scope.g));
const $setup__script = _script("a2", ($scope) => _on($scope.b, "click", function() {
	$error($scope, $scope.g ? void 0 : "bad");
}));
