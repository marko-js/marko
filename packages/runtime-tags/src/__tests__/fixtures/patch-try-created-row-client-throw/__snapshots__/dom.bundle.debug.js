// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom(message) {
	throw new Error(message);
}
const $if_content__setup = ($scope) => _text($scope["#text/0"], boom("row"));
const $for_content__if = /*@__PURE__*/ _if("#text/2", "<p> </p>", "D ", $if_content__setup);
const $for_content__open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#5", /*@__PURE__*/ _fill_let("open/4", ($scope) => $for_content__if($scope, $scope.open ? 0 : 1)));
const $for_content__setup__script = _script("__tests__/template.marko/effect#2", ($scope) => _on($scope["#button/0"], "click", function() {
	$for_content__open($scope, !$scope.open);
}));
const $for_content__setup = ($scope) => {
	_text($scope["#text/1"], $scope["#LoopKey"]);
	$for_content__open($scope, true);
	$for_content__setup__script($scope);
};
const $catch_content__$params = ($scope, err) => _text($scope["#text/0"], err?.message);
const $catch_content = _content_resume("__tests__/template.marko/content#1", "<b> </b>", "D ", 0, $catch_content__$params);
const $try_content__for = /*@__PURE__*/ _for_of("#text/0", "<button> </button><!><!>", " D l%", $for_content__setup);
const $try_content__input_items = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_items#0", "input_items/4", ($scope) => $try_content__for($scope, [$scope._.input_items, "id"]));
const $try_content__setup = $try_content__input_items;
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, 0, $catch_content);
const $setup = $try;
const $input = ($scope, input) => $input_items($scope, input.items);
const $input_items__closure = /*@__PURE__*/ _closure($try_content__input_items);
const $input_items = /*@__PURE__*/ _const("input_items", $input_items__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
