// template.marko
const $template = "<button>toggle</button><section></section>";
const $walks = " b b";
const $setup = [["__tests__/template.marko/setup/mode+one+two#6"], ["__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko __tests__/template.marko/setup/mode+one+two#6!__tests__/template.marko/effect#0; b ;<button>toggle</button><section></section>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_b = _write_guard($scope0_reason, 0), $wi__input_b = _write_if($scope0_reason, 0), $cg__input_b = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_b__closures = new Set();
	let mode = false;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	const one = { content: _content_resume("__tests__/template.marko/content#1", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<em>one ${_text_mark($scope1_id, "#text/0", input.b, $wg__input_b * 2)}</em>`);
		$cg__input_b && _patch_render($scope1_id, "__tests__/template.marko/subscribe/input_b#2");
		_subscribe($wi__input_b && $input_b__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:2"), "__tests__/template.marko/subscribe/input_b#2", $wg__input_b);
	}, $scope0_id) };
	const two = { content: _content_resume("__tests__/template.marko/content#3", () => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason();
		_html(`<strong>two ${_text_mark($scope2_id, "#text/0", input.b, $wg__input_b * 2)}</strong>`);
		$cg__input_b && _patch_render($scope2_id, "__tests__/template.marko/subscribe/input_b#4");
		_subscribe($wi__input_b && $input_b__closures, _scope($scope2_id, {
			_: _scope_with_id($scope0_id),
			"ClosureSignalIndex:input_b/9": $wi__input_b && 1
		}, "__tests__/template.marko", "6:2"), "__tests__/template.marko/subscribe/input_b#4", $wg__input_b);
	}, $scope0_id) };
	_html("<section>");
	_attr_content("#section/1", $scope0_id, mode ? one : two, 0);
	_html(`</section>${_el_mark($scope0_id, "#section/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_write($scope0_id, "PatchWrite:one", one, 1);
	_patch_write($scope0_id, "PatchWrite:two", two, 1);
	_patch_let($scope0_id, "__tests__/template.marko/fill/mode#5", mode);
	_scope($scope0_id, {
		input_b: input.b,
		mode,
		one,
		two,
		"ClosureScopes:input_b/9": $wi__input_b && $input_b__closures
	}, "__tests__/template.marko", 0, {
		input_b: ["input.b"],
		mode: "1:6",
		one: "3:9",
		two: "6:9"
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_b", input.b, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_b#7", "input_b");
}, 1);
