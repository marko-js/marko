// template.marko
const $D_content__walks = "b%c";
const $D_content__template = "<!><!><!>";
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($D_content__template);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($D_content__walks);
const $setup = [["#childScope/0>"]];
_shells({ "__tests__/template.marko": `__tests__/template.marko #childScope/0>;${((_w0) => `b/${_w0}&b`)($D_content__walks)};${((_w0) => `<!>${_w0}<!>`)($D_content__template)}` });
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $n__closures = new Set();
	let n = 0;
	const D = { content: _content("__tests__/template.marko/content#0", ({ on }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason(), $wg__on = _write_guard($scope1_reason, 0);
		const k = "z";
		_if(() => {
			if (on) {
				const $scope2_id = _scope_id();
				_html(`<span>${_escape(k)}</span><button>${_text_mark($scope2_id, "#text/2", n)}</button>${_el_mark($scope2_id, "#button/1")}`);
				_script($scope2_id, "__tests__/template.marko/effect#1");
				_subscribe($n__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "4:4"), "__tests__/template.marko/subscribe/n#2");
				return 0;
			}
		}, $scope1_id, "#text/0", $wg__on, $wg__on);
		_patch_write($scope1_id, "PatchWrite:k", k, 1);
		_scope($scope1_id, {
			k: _write_if($scope1_reason, 0) && k,
			_: _scope_with_id($scope0_id)
		}, "__tests__/template.marko", "2:2", { k: "3:10" });
	}, $scope0_id) };
	_set_scope_reason(2);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	D.content({ on: n + 1 });
	_patch_child_end();
	_patch_let($scope0_id, "__tests__/template.marko/fill/n#3", n);
	_scope($scope0_id, {
		n,
		"ClosureScopes:n/2": $n__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { n: "1:6" });
	_resume_branch($scope0_id);
}, 1);
