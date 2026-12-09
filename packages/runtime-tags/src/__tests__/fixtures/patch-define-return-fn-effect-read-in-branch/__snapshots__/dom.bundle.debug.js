// template.marko
const $template = "<output id=out></output><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $Make_content__title = /*@__PURE__*/ _const("title", ($scope) => _return($scope, $_return($scope)));
const $Make_content__$params = ($scope, $params2) => $Make_content__$temp($scope, $params2[0]);
const $Make_content__$temp = ($scope, $temp) => $Make_content__title($scope, $temp.title);
const $if_content__title__script = _script_patch("__tests__/template.marko_1_title#5 title", ($scope) => _debug_el_read($scope["#p/0"]).textContent = $scope.title);
const $if_content__title = /*@__PURE__*/ _const("title", $if_content__title__script);
const $if_content__input_other = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__title($scope, $scope._.input_other), "__tests__/template.marko_1_input_other#0:4/setup");
const $if_content__setup = ($scope) => {
	$if_content__input_other._($scope);
	$if_content__input_title._($scope);
	_var($scope, "#childScope/1", $if_content__fn);
};
const $if_content__input_title = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $Make_content__title($scope["#childScope/1"], $scope._.input_title), "__tests__/template.marko_1_input_title#0:5/setup");
const $if_content__fn__script = _script_patch("__tests__/template.marko_1_fn#6 fn", ($scope) => {
	{
		const el = _debug_el_read($scope["#pre/4"]);
		el.textContent += el.fn === $scope.fn ? "same;" : "new;";
		el.fn = _debug_el_read($scope["#button/3"]).onclick = $scope.fn;
	}
});
const $if_content__fn = _var_resume("__tests__/template.marko_1_fn#6/var", /*@__PURE__*/ _const("fn", $if_content__fn__script));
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
_bind_resume("__tests__/template.marko_2/_return title", $_return);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
