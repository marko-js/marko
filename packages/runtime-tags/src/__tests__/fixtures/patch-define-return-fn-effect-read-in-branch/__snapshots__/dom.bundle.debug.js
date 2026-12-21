// template.marko
const $template = "<output id=out></output><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $Make_content__title = /*@__PURE__*/ _const("title", ($scope) => _return($scope, $_return($scope)));
const $Make_content__$params = ($scope, $params2) => $Make_content__$temp($scope, $params2[0]);
const $Make_content__$temp = ($scope, $temp) => $Make_content__title($scope, $temp.title);
const $if_content__title__script = _script_patch(_filled_id("__tests__/template.marko/effect/title#3 title"), ($scope) => _debug_el_read($scope["#p/0"]).textContent = $scope.title);
const $if_content__title = /*@__PURE__*/ _const("title", $if_content__title__script);
const $if_content__input_other = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_other#6", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__title($scope, $scope._.input_other)));
const $if_content__setup = ($scope) => {
	$if_content__input_other._($scope);
	$if_content__input_title._($scope);
	_var($scope, "#childScope/1", $if_content__fn);
};
const $if_content__input_title = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_title#7", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $Make_content__title($scope["#childScope/1"], $scope._.input_title)));
const $if_content__fn__script = _script_patch(_filled_id("__tests__/template.marko/effect/fn#2 fn"), ($scope) => {
	{
		const el = _debug_el_read($scope["#pre/4"]);
		el.textContent += el.fn === $scope.fn ? "same;" : "new;";
		el.fn = _debug_el_read($scope["#button/3"]).onclick = $scope.fn;
	}
});
const $if_content__fn = _var_resume("__tests__/template.marko/var/fn#1", /*@__PURE__*/ _const("fn", $if_content__fn__script));
const $if = /*@__PURE__*/ _if("#text/0", "<p></p><button class=call>call</button><pre></pre>", " 0&b b ", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_other($scope, input.other);
	$input_title($scope, input.title);
};
const $input_other = /*@__PURE__*/ _const("input_other", $if_content__input_other);
const $input_title = /*@__PURE__*/ _const("input_title", $if_content__input_title);
const $_return = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.title;
};
_resumed[_filled_id("__tests__/template.marko/fn/$_return#0 title")] = $_return;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
