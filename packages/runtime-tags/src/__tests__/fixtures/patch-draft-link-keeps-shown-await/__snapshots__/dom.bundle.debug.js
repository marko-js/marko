// template.marko
const $template = "<a>Next</a><p>Page <!></p><p class=status> </p><!><!>";
const $walks = " bDb%lD l%c";
const $await_content__$params = ($scope, books) => _text($scope["#text/0"], books);
const $placeholder_content = _content_resume("__tests__/template.marko_2*content", "<i>skeleton</i>");
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<ul> </ul>", "D ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__input_books = /*@__PURE__*/ _closure_get("input_books/13", ($scope) => $try_content__await_promise($scope, $scope._.input_books), "__tests__/template.marko_1_input_books#0:8/subscribe");
const $try_content__setup = ($scope) => {
	$try_content__input_books($scope);
	$await_content($scope);
};
const $page = /*@__PURE__*/ _fill_draft("__tests__/template.marko_0_page#9/fill", "page/9", ($scope) => {
	_attr($scope["#a/0"], "href", `?page=${$scope.page + 1}`);
	_text($scope["#text/1"], $scope.page);
});
const $input_page = $page;
const $status = /*@__PURE__*/ _fill_draft("__tests__/template.marko_0_status#11/fill", "status/11", ($scope) => _text($scope["#text/2"], $scope.status));
const $input_status = $status;
const $try = /*@__PURE__*/ _try("#text/3", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#a/0"], "click", function() {
	$page($scope, $scope.page + 1);
	$status($scope, "loading");
}));
function $setup($scope) {
	$try($scope);
	$setup__script($scope);
}
const $input = ($scope, input) => {
	$input_page($scope, input.page);
	$input_status($scope, input.status);
	$input_books($scope, input.books);
};
const $input_books__closure = /*@__PURE__*/ _closure($try_content__input_books);
const $input_books = /*@__PURE__*/ _const("input_books", $input_books__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
