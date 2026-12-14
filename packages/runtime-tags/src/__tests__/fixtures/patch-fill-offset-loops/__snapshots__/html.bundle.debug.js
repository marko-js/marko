// template.marko
const $template = "<main><h1> </h1><!><button>+</button></main>";
const $walks = "E l%b l";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0;E l%b ;<main><h1> </h1><!><button>+</button></main>",
	"__tests__/template.marko_1*shell": "__tests__/template.marko_1*shell;b%;<!><!><!>",
	"__tests__/template.marko_2*shell": "__tests__/template.marko_2*shell __tests__/template.marko_2_count#0:8/subscribe;D ;<p> </p>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_suffix = _client_guard($scope0_reason, 2), $sg__input_suffix = _server_guard($scope0_reason, 2), $cg__input_rows = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let $input_suffix__closures;
	const $count__closures = new Set();
	let count = 0;
	_html(`<main><h1>${_text_mark($scope0_id, "#text/0", input.heading, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</h1>`);
	_for_of(input.rows, (row) => {
		const $scope1_id = _scope_id();
		$input_suffix__closures ||= new Set();
		_for_of(row.cells, (cell) => {
			const $scope2_id = _scope_id();
			_html(`<p>${_text_mark($scope2_id, "#text/0", cell + ":" + input.suffix + "@" + count)}</p>`);
			_unfilled_if($scope0_reason, 2) && ($cg__input_suffix || $cg__input_rows) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_suffix#0:7/subscribe");
			_patch_render($scope2_id, "__tests__/template.marko_2_input_suffix#0:7_count#0:8/setup", _filled_guard($scope0_reason, 2) && "^^input_suffix");
			_subscribe($count__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_suffix__closures, _scope($scope2_id, {
				"#LoopKey": cell,
				_: _scope_with_id($scope1_id)
			}, "__tests__/template.marko", "5:6", { "#LoopKey": "5:10" }), $cg__input_suffix && "__tests__/template.marko_2_input_suffix#0:7/subscribe"), "__tests__/template.marko_2_count#0:8/subscribe");
		}, (cell) => cell, $scope1_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko_2*shell", $scope0_reason, 1);
		_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "4:4");
	}, (row) => row.id, $scope0_id, "#text/1", 1, 1, 1, 0, 0, "__tests__/template.marko_1*shell", $scope0_reason, 1);
	_html(`<button>+</button>${_el_mark($scope0_id, "#button/2")}</main>`);
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_count#8/fill", count);
	_scope($scope0_id, {
		input_suffix: (!$sg__input_suffix || _unfilled_if($scope0_reason, 1) || $input_suffix__closures) && input.suffix,
		count,
		"ClosureScopes:input_suffix/9": _write_if($scope0_reason, 2) && $input_suffix__closures,
		"ClosureScopes:count/10": $count__closures
	}, "__tests__/template.marko", 0, {
		input_suffix: ["input.suffix"],
		count: "1:6"
	}) || _filled_guard($scope0_reason, 2) && (!$sg__input_suffix || _unfilled_if($scope0_reason, 1) || $input_suffix__closures) && _patch_write($scope0_id, "PatchMarkedWrite:input_suffix", input.suffix, !$sg__input_suffix) && $cg__input_rows && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_suffix#7/subscribers", "input_suffix");
}, 1);
