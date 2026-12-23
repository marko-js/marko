// tags/child.marko
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_title = _write_guard($scope0_reason, 0), $wi__input_title = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_title__closures = /* @__PURE__ */ new Set();
	({ content: _content("b0", ({ content }) => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_dynamic_tag($scope1_id, "a", content, { text: input.title }, 0, 0, $wg__input_title);
		$wi__input_title && _subscribe($input_title__closures, _scope($scope1_id, {
			d: content,
			_: _scope_with_id($scope0_id)
		}), "b1", $wg__input_title);
	}, $scope0_id) }).content({ content: _content_resume("b2", ({ text }) => {
		const $scope2_reason = _scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "a", text, _write_guard($scope2_reason, 0))}</p>`);
		_write_if($scope2_reason, 0) && _scope($scope2_id, {});
	}, $scope0_id) });
	$wi__input_title && _scope($scope0_id, { e: $input_title__closures });
});

// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let title = "a";
	_html(`<button>change</button>${_el_mark($scope0_id, "a")}`);
	_set_scope_reason(2);
	const $childScope = _peek_scope_id();
	child_default({ title });
	_script($scope0_id, "a0");
	_scope($scope0_id, {
		c: title,
		b: _existing_scope($childScope)
	});
}, 1);
