// template.marko
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_pages = _write_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let open = true;
	const link = input.home;
	_html(`<button>Toggle</button>${_el_mark($scope0_id, "a")}`);
	_for_of(input.pages, (page) => {
		const $scope1_id = _scope_id();
		const { label: $label, ...$link } = page || {};
		_if(() => {
			{
				const $scope2_id = _scope_id();
				_html(`<a${_attrs($link, "a", $scope2_id, "a")}>${_text_mark($scope2_id, "b", page.label, $wg__input_pages)}</a>${_el_mark($scope2_id, "a")}`);
				_script($scope2_id, "a1");
				_scope($scope2_id, {});
				return 0;
			}
		}, $scope1_id, "a", 1, 1, 0, 0, 1);
		_html(`<a${_attr("href", link.href)}>Home</a>${_el_mark($scope1_id, "b", _write_guard($scope0_reason, 0))}`);
		_scope($scope1_id, {
			e: page?.label,
			f: $link,
			_: _scope_with_id($scope0_id)
		});
	}, 0, $scope0_id, "b", 1, $wg__input_pages);
	_script($scope0_id, "a0");
	_scope($scope0_id, {
		g: open,
		i: _write_if($scope0_reason, 1) && link?.href
	});
}, 1);
