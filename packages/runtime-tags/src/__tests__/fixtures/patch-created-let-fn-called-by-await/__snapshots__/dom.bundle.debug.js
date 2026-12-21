// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $await_content__add__OR__value = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/add+value#5", 3, ($scope) => _text($scope["#text/0"], $scope._.add($scope.value)));
const $await_content__add = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/add#1", "add/4", $await_content__add__OR__value);
const $await_content__setup = $await_content__add;
const $await_content__value = /*@__PURE__*/ _const("value", $await_content__add__OR__value);
const $await_content__$params = $await_content__value;
const $if_content__add__closure = /*@__PURE__*/ _closure($await_content__add);
const $if_content__add = /*@__PURE__*/ _const("add", $if_content__add__closure);
const $if_content__n = /*@__PURE__*/ _fill("__tests__/template.marko/fill/n#3", /*@__PURE__*/ _fill_let("n/2", ($scope) => $if_content__add($scope, (v) => v + $scope.n)));
const $await_content = /*@__PURE__*/ _await_content("#text/1", "<span> </span>", "D ", $await_content__setup);
const $if_content__await_promise = /*@__PURE__*/ _await_promise("#text/1", $await_content__$params);
const $if_content__setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$if_content__n($scope, 5);
}));
const $if_content__setup = ($scope) => {
	$await_content($scope);
	$if_content__n($scope, 1);
	$if_content__await_promise($scope, resolveAfter(1, 1));
	$if_content__setup__script($scope);
};
const $if = /*@__PURE__*/ _if("#text/0", "<button>set</button><!><!>", " b%", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => $input_show($scope, input.show);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
