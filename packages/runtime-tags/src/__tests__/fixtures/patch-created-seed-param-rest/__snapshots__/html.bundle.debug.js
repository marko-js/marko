// tags/child.marko
const $template$1 = "<!><!><button class=pick> </button>";
const $walks$1 = "b%0&b D l";
const $setup$1 = [[], ["__tests__/tags/child.marko/effect#3"]];
_shells({
	"__tests__/tags/child.marko": "__tests__/tags/child.marko !__tests__/tags/child.marko/effect#3;b%0&b D ;<!><!><button class=pick> </button>",
	"__tests__/tags/child.marko/shell#7": "__tests__/tags/child.marko/shell#7 __tests__/tags/child.marko/setup/a+$temp_b+n#9!__tests__/tags/child.marko/effect#4; D ;<button class=row> </button>"
});
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_for_of([{
		a: 1,
		b: 2
	}], ({ a, b: $temp_b }) => {
		const $scope1_id = _scope_id();
		let n = 0;
		const sum = _resume_scoped(() => a + $temp_b + n, "__tests__/tags/child.marko/fn/$sum#0", $scope1_id);
		_html(`<button class=row>${_text_mark($scope1_id, "#text/1", n)}</button>${_el_mark($scope1_id, "#button/0")}`);
		_script($scope1_id, "__tests__/tags/child.marko/effect#4");
		_patch_write($scope1_id, "PatchWrite:a", a, 1);
		_patch_write($scope1_id, "PatchWrite:$temp_b", $temp_b, 1);
		_patch_let($scope1_id, "__tests__/tags/child.marko/fill/n#8", n);
		_scope($scope1_id, {
			a,
			$temp_b,
			n,
			sum
		}, "__tests__/tags/child.marko", "1:2", {
			a: "1:8",
			$temp_b: ["$temp.b", "1:6"],
			n: "2:8",
			sum: "3:10"
		});
	}, 0, $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/tags/child.marko/shell#7", 0, 0);
	const Pick = { content: _content("__tests__/tags/child.marko/content#5", ({ ...all }) => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason();
		const $return = all.calc;
		return $return;
	}, $scope0_id) };
	let s = 0;
	_set_scope_reason(2);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0, 1);
	let v = Pick.content({ calc: _resume_scoped(function() {
		return s + typeof v;
	}, "__tests__/tags/child.marko/fn/$calc#1", $scope0_id) });
	_var($scope0_id, "#scopeOffset/2", $childScope, "__tests__/tags/child.marko/var/v#2");
	_patch_child_end();
	_html(`<button class=pick>${_text_mark($scope0_id, "#text/4", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</button>${_el_mark($scope0_id, "#button/3")}`);
	_script($scope0_id, "__tests__/tags/child.marko/effect#3");
	_patch_let($scope0_id, "__tests__/tags/child.marko/fill/s#6", s);
	_scope($scope0_id, {
		s,
		v,
		"#childScope/1": _existing_scope($childScope)
	}, "__tests__/tags/child.marko", 0, {
		s: "9:6",
		v: "10:7"
	});
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#0": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&`)($walks$1)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_label = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			child_default({ label: input.label });
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_label#1");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "1:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#0"], $scope0_reason, 0);
	$fg__input_label && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_label#1", "input_label");
	_scope($scope0_id, { input_label: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.label }, "__tests__/template.marko", 0, { input_label: ["input.label"] }) || $fg__input_label && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 1));
}, 1);
