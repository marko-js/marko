// tags/child.marko
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_show = _write_guard($scope0_reason, 0), $wi__input_show = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_show__closures = /* @__PURE__ */ new Set();
	({ content: _content("b0", ({ content }) => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_if(() => {
			if (input.show) {
				const $scope2_id = _scope_id();
				_dynamic_tag($scope2_id, "a", content, {}, 0, 0, 0);
				$wi__input_show && _scope($scope2_id, {});
				return 0;
			}
		}, $scope1_id, "a", $wg__input_show, $wg__input_show);
		$wi__input_show && _subscribe($input_show__closures, _scope($scope1_id, {
			d: content,
			_: _scope_with_id($scope0_id)
		}), "b1", $wg__input_show);
	}, $scope0_id) }).content({ content: _content_resume("b2", () => {
		_scope_reason();
		_scope_id();
		_html("<b>hi</b>");
	}, $scope0_id) });
	$wi__input_show && _scope($scope0_id, { e: $input_show__closures });
});

// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let show = false;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "a")}`);
	_set_scope_reason(2);
	const $childScope = _peek_scope_id();
	child_default({ show });
	_script($scope0_id, "a0");
	_scope($scope0_id, {
		c: show,
		b: _existing_scope($childScope)
	});
}, 1);
