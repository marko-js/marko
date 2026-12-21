// template.marko
const $template = "<!><!><!><!>";
const $walks = "b%b%c";
const $setup = ($_) => {};
function author(name) {
	return Object.defineProperty({
		name,
		loaded: false
	}, "posts", { get() {
		throw new Error("Not loaded");
	} });
}
const $else_content2__created_name = /*@__PURE__*/ _if_closure("#text/0", 1, ($scope) => _text($scope["#text/0"], $scope._.created_name));
const $else_content2__setup = $else_content2__created_name;
const $if_content3__created_posts = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _text($scope["#text/0"], $scope._.created_posts));
const $if_content3__setup = $if_content3__created_posts;
const $else_content__controlled_name = /*@__PURE__*/ _if_closure("#text/0", 1, ($scope) => _text($scope["#text/0"], $scope._.controlled_name));
const $else_content__setup = $else_content__controlled_name;
const $if_content2__controlled_posts = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _text($scope["#text/0"], $scope._.controlled_posts));
const $if_content2__setup = $if_content2__controlled_posts;
const $if_content__created = _fill_resume("__tests__/template.marko/fill/created#3", /*@__PURE__*/ _fill_let("created/1", ($scope) => {
	$if_content__created_loaded($scope, $scope.created?.loaded);
	$if_content__created_posts($scope, $scope.created?.posts);
	$if_content__created_name($scope, $scope.created?.name);
}));
const $if_content__input_name = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_name#4", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__created($scope, author($scope._.input_name))));
const $if_content__setup = $if_content__input_name;
const $if_content__if = /*@__PURE__*/ _if("#text/0", "<p> </p>", "D ", $if_content3__setup, "<i> </i>", "D ", $else_content2__setup);
const $if_content__created_loaded = /*@__PURE__*/ _const("created_loaded", ($scope) => $if_content__if($scope, $scope.created_loaded ? 0 : 1));
const $if_content__created_posts = /*@__PURE__*/ _const("created_posts", $if_content3__created_posts);
const $if_content__created_name = /*@__PURE__*/ _const("created_name", $else_content2__created_name);
const $controlled = _fill_let_change_resume("__tests__/template.marko/fill/controlled#1", "controlled/5", ($scope) => {
	$controlled_loaded($scope, $scope.controlled?.loaded);
	$controlled_posts($scope, $scope.controlled?.posts);
	$controlled_name($scope, $scope.controlled?.name);
});
const $if = /*@__PURE__*/ _if("#text/0", "<h1> </h1>", "D ", $if_content2__setup, "<h2> </h2>", "D ", $else_content__setup);
const $controlled_loaded = /*@__PURE__*/ _const("controlled_loaded", ($scope) => $if($scope, $scope.controlled_loaded ? 0 : 1));
const $controlled_posts = /*@__PURE__*/ _const("controlled_posts", $if_content2__controlled_posts);
const $controlled_name = /*@__PURE__*/ _const("controlled_name", $else_content__controlled_name);
const $if2 = /*@__PURE__*/ _if("#text/1", "<!><!><!>", "b%", $if_content__setup);
const $input_name = /*@__PURE__*/ _const("input_name", ($scope) => {
	$controlled($scope, author($scope.input_name), $valueChange);
	$if2($scope, $scope.input_name ? 0 : 1);
	$if_content__input_name($scope);
});
const $input = ($scope, input) => $input_name($scope, input.name);
function $valueChange() {}
_resumed["__tests__/template.marko/fn/$valueChange#0"] = $valueChange;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
