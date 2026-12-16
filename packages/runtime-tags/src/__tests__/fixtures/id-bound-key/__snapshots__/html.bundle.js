// tags/store.marko
var store_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let last = 0;
	return {
		last,
		set: _resume_scoped(function(next) {
			last = next;
		}, "b0", $scope0_id)
	};
});

// template.marko
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_show = _write_guard($scope0_reason, 2), $wi__input_show = _write_if($scope0_reason, 2), $wg__input_keys = _write_guard($scope0_reason, 1), $wi__input_keys__OR__input_show = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let $input_show__closures;
	_for_of(input.keys, (name) => {
		const $scope1_id = _scope_id();
		let $for_content__store_set__closures;
		$input_show__closures ||= /* @__PURE__ */ new Set();
		const $childScope = _peek_scope_id();
		let store = store_default({});
		_var($scope1_id, "b", $childScope, "a0");
		const uid = _id();
		_html(`<label${_attr("for", uid)}>${_escape(name)}</label><input${_attr("id", uid)}><p>${_escape(name)}:${_text_mark($scope1_id, "g", store.last, 2)}</p>`);
		_for_of(input.keys.toReversed(), (other) => {
			const $scope2_id = _scope_id();
			$for_content__store_set__closures ||= /* @__PURE__ */ new Set();
			_if(() => {
				if (input.show && other === name) {
					const $scope3_id = _scope_id();
					let count = 0;
					_html(`<span>Seen ${_text_mark($scope3_id, "a", count, 2)}</span><button>+</button>${_el_mark($scope3_id, "b")}`);
					_script($scope3_id, "a1");
					_subscribe($for_content__store_set__closures, _scope($scope3_id, {
						c: count,
						_: _scope_with_id($scope2_id),
						d: store.set || void 0
					}), "a2");
					return 0;
				}
			}, $scope2_id, "a", $wg__input_show, $wg__input_show);
			_subscribe($wi__input_show && $input_show__closures, _scope($scope2_id, {
				M: $wi__input_show && other,
				_: _scope_with_id($scope1_id)
			}), "a3", $wg__input_show);
		}, (n) => n, $scope1_id, "h", $wg__input_keys, $wg__input_keys);
		_scope($scope1_id, {
			M: $wi__input_show && name,
			l: $wi__input_keys__OR__input_show && store?.set,
			_: $wi__input_keys__OR__input_show && _scope_with_id($scope0_id),
			a: _existing_scope($childScope),
			n: $for_content__store_set__closures
		});
	}, (n) => n, $scope0_id, "a", $wg__input_keys, $wg__input_keys);
	$wi__input_keys__OR__input_show && _scope($scope0_id, {
		e: _write_if($scope0_reason, 1) && input.show,
		g: $wi__input_show && $input_show__closures
	});
}, 1);
