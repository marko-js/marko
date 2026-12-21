// template.marko
const $D_content__walks = "b%b b";
const $D_content__template = "<!><!><button>t</button>";
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<p> </p>`)($D_content__template);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&D l`)($D_content__walks);
const $setup = [["#childScope/0>__tests__/template.marko/subscribe/open#2"], ["#childScope/0>__tests__/template.marko/effect#1"]];
_shells({ "__tests__/template.marko": `__tests__/template.marko #childScope/0>__tests__/template.marko/subscribe/open#2!#childScope/0>__tests__/template.marko/effect#1;${((_w0) => `b/${_w0}&D l`)($D_content__walks)};${((_w0) => `<!>${_w0}<p> </p>`)($D_content__template)}` });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_x = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $open__closures = new Set();
	let open = true;
	const D = { content: _content("__tests__/template.marko/content#0", ({ c }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason(), $fg__c = _filled_guard($scope1_reason, 0);
		_if(() => {
			if (open) {
				const $scope2_id = _scope_id();
				_html(`<div>${_unescaped(c)}</div><p>${_unescaped(c)}<b></b>${_escape(c)}</p><section${_attr("title", c)}></section>`);
				_scope($scope2_id, {}, "__tests__/template.marko", "3:4");
				return 0;
			}
		}, $scope1_id, "#text/0");
		_html(`<button>t</button>${_el_mark($scope1_id, "#button/1")}`);
		_script($scope1_id, "__tests__/template.marko/effect#1");
		$fg__c && _patch_render($scope1_id, "__tests__/template.marko/setup/c#4", "c");
		_subscribe($open__closures, _scope($scope1_id, {
			c,
			_: _scope_with_id($scope0_id)
		}, "__tests__/template.marko", "2:2", { c: "2:13" }), "__tests__/template.marko/subscribe/open#2") || $fg__c && _patch_write($scope1_id, "PatchMarkedWrite:c", c, 1);
	}, $scope0_id) };
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	D.content({ c: "<i>x</i>" });
	_patch_child_end();
	_html(`<p>${_text_mark($scope0_id, "#text/1", input.x, $wg__input_x, $scope0_reason, 0)}</p>`);
	_patch_let($scope0_id, "__tests__/template.marko/fill/open#3", open);
	_scope($scope0_id, {
		open,
		"ClosureScopes:open/6": $open__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { open: "1:6" });
	$wg__input_x || _resume_branch($scope0_id);
}, 1);
