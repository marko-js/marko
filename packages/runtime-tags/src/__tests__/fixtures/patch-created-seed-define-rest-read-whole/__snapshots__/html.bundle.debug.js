// tags/child.marko
const $A_content__walks = "b%c";
const $A_content__template = "<!><!><!>";
const $template$1 = /*@__PURE__*/ ((_w0) => `<!>${_w0}<button class=s> </button>`)($A_content__template);
const $walks$1 = /*@__PURE__*/ ((_w0) => `b/${_w0}& D l`)($A_content__walks);
const $setup$1 = [[], ["__tests__/tags/child.marko/effect#2"]];
_shells({
	"__tests__/tags/child.marko": `__tests__/tags/child.marko !__tests__/tags/child.marko/effect#2;${((_w0) => `b/${_w0}& D l`)($A_content__walks)};${((_w0) => `<!>${_w0}<button class=s> </button>`)($A_content__template)}`,
	"__tests__/tags/child.marko/shell#7": "__tests__/tags/child.marko/shell#7 __tests__/tags/child.marko/setup/n#8!__tests__/tags/child.marko/effect#4; D ;<button class=a> </button>"
});
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const A = { content: _content("__tests__/tags/child.marko/content#3", ({ calc, ...rest }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		let n = 0;
		_if(() => {
			if (true) {
				const $scope2_id = _scope_id();
				const g = _resume_scoped(() => n + JSON.stringify(rest), "__tests__/tags/child.marko/fn/$g#0", $scope2_id);
				_html(`<button class=a>${_text_mark($scope2_id, "#text/1", n)}</button>${_el_mark($scope2_id, "#button/0")}`);
				_script($scope2_id, "__tests__/tags/child.marko/effect#4");
				_patch_render($scope2_id, "__tests__/tags/child.marko/setup/rest+n#9", _filled_guard($scope1_reason, 1) && "^rest");
				_scope($scope2_id, {
					g,
					_: _scope_with_id($scope1_id)
				}, "__tests__/tags/child.marko", "3:4", { g: "4:12" });
				return 0;
			}
		}, $scope1_id, "#text/0", 1, 0, 1, 0, 0, ["__tests__/tags/child.marko/shell#7"], 0, 0);
		_patch_let($scope1_id, "__tests__/tags/child.marko/fill/n#6", n);
		_scope($scope1_id, {
			calc,
			rest,
			n
		}, "__tests__/tags/child.marko", "1:2", {
			calc: "1:13",
			rest: "1:22",
			n: "2:8"
		}) || _filled_guard($scope1_reason, 1) && _patch_write($scope1_id, "PatchMarkedWrite:rest", rest, !_server_guard($scope1_reason, 1));
		_resume_branch($scope1_id);
	}, $scope0_id) };
	let s = 0;
	_set_scope_reason(2 | _updates_from($scope0_reason, 0) << 3);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	A.content({
		calc: _resume_scoped(function() {
			return s;
		}, "__tests__/tags/child.marko/fn/$calc#1", $scope0_id),
		label: input.label
	});
	_patch_child_end();
	_html(`<button class=s>${_text_mark($scope0_id, "#text/2", s)}</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/tags/child.marko/effect#2");
	_patch_let($scope0_id, "__tests__/tags/child.marko/fill/s#5", s);
	_scope($scope0_id, {
		s,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/tags/child.marko", 0, { s: "8:6" });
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
