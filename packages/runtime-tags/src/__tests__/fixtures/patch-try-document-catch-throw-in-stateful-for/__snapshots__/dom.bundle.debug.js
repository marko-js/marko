// template.marko
const $template = "<button>add</button><!><!>";
const $walks = " b%c";
function len(data) {
	return data.label.length;
}
const $catch_content = _content_resume("__tests__/template.marko/content#3", "caught");
const $for_content__input_data = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_data#2", "input_data/6", ($scope) => _text($scope["#text/1"], len($scope._._.input_data)), ($scope) => $scope._._, "__tests__/template.marko/subscribers/input_data#6", 0);
const $for_content__setup = $for_content__input_data;
const $for_content__$params = ($scope, row) => _text($scope["#text/0"], row);
const $try_content__for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<p><!>: <!></p>", "D%c%", $for_content__setup, $for_content__$params);
const $try_content__rows = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/rows#1", "rows/7", ($scope) => $try_content__for($scope, [$scope._.rows]));
const $try_content__setup = $try_content__rows;
const $rows__closure = /*@__PURE__*/ _closure($try_content__rows);
const $rows = /*@__PURE__*/ _fill("__tests__/template.marko/fill/rows#4", /*@__PURE__*/ _fill_let("rows/5", $rows__closure));
const $try = /*@__PURE__*/ _try("#text/1", "<!><!><!>", "b%", $try_content__setup, 0, $catch_content);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$rows($scope, [...$scope.rows, $scope.rows.length + 1]);
}));
function $setup($scope) {
	$rows($scope, [1]);
	$try($scope);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_data($scope, input.data);
const $input_data__closure = /*@__PURE__*/ _closure($for_content__input_data);
const $input_data = /*@__PURE__*/ _const("input_data", $input_data__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
