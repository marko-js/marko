// template.marko
const $template = "<main><!><button>+</button></main>";
const $walks = "D%b l";
const $if_content__input_title__script = _script_patch(_filled_id("__tests__/template.marko/effect/input_title#1 ^input_title"), ($scope) => document.querySelector("main").dataset.title = $scope._.input_title);
const $if_content__input_title = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_title#3", /*@__PURE__*/ _if_closure("#text/0", 0, $if_content__input_title__script));
const $if_content__setup = $if_content__input_title;
const $if = /*@__PURE__*/ _if("#text/0", "<p>big</p>", 0, $if_content__setup);
const $count = /*@__PURE__*/ _fill("__tests__/template.marko/fill/count#2", /*@__PURE__*/ _fill_let("count/5", ($scope) => $if($scope, $scope.count > 1 ? 0 : 1)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$count($scope, 0);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_title($scope, input.title);
const $input_title = /*@__PURE__*/ _const("input_title", $if_content__input_title);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
