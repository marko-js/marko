// template.marko
const $D_content__walks = "b%b b";
const $D_content__template = "<!><!><button>t</button>";
_shells({ a: `a a>a3!a>a1;${((_w0) => `b/${_w0}&D l`)($D_content__walks)};${((_w0) => `<!>${_w0}<p> </p>`)($D_content__template)}` });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_x = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $open__closures = /* @__PURE__ */ new Set();
	let open = true;
	const D = { content: _content("a0", ({ c }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason(), $fg__c = _filled_guard($scope1_reason, 0);
		_if(() => {
			{
				const $scope2_id = _scope_id();
				_html(`<div>${_unescaped(c)}</div><p>${_unescaped(c)}<b></b>${_escape(c)}</p><section${_attr("title", c)}></section>`);
				_scope($scope2_id, {});
				return 0;
			}
		}, $scope1_id, "a");
		_html(`<button>t</button>${_el_mark($scope1_id, "b")}`);
		_script($scope1_id, "a1");
		$fg__c && _patch_render($scope1_id, "a2", "e");
		_subscribe($open__closures, _scope($scope1_id, {
			e: c,
			_: _scope_with_id($scope0_id)
		}), "a3") || $fg__c && _patch_write($scope1_id, "xe", c, 1);
	}, $scope0_id) };
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	D.content({ c: "<i>x</i>" });
	_patch_child_end();
	_html(`<p>${_text_mark($scope0_id, "b", input.x, $wg__input_x, $scope0_reason, 0)}</p>`);
	_patch_let($scope0_id, "a4", open);
	_scope($scope0_id, {
		f: open,
		g: $open__closures,
		a: _existing_scope($childScope)
	});
	$wg__input_x || _resume_branch($scope0_id);
}, 1);
